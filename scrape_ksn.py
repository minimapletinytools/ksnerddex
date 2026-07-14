"""
Phase 1: Crawl all KSN blog posts, filter to steel-data posts, download their images.
Phase 2: Run Claude vision on each image WITH its post context to extract steel data.
Phase 3: Aggregate into a CSV.

Run phase 1 first, review, then run phase 2+3.
"""
import os, re, sys, json, time, base64, csv
import requests
from bs4 import BeautifulSoup
from pathlib import Path
from urllib.parse import urljoin

HEADERS = {
    'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
    'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
}
BASE = "https://knifesteelnerds.com"
OUT_DIR = Path(__file__).parent / "ksn_images"

# Keywords that strongly suggest a post has actual test data (not just general articles)
# Posts we want: ones with actual measured test data for steel specs.
# Use TITLE-level signals only — body matching was too loose and caught tutorials.

# Hard include: title phrases that almost always mean a multi-steel data/comparison post
TITLE_INCLUDE = [
    # The main big ratings post
    'rated by a metallurgist',
    'knife steels rated',
    'estimate knife steel properties',
    # Explicit multi-steel testing posts
    'testing of',
    'edge retention testing',
    'toughness testing',
    'corrosion testing',
    'edge retention and toughness',
    'toughness and edge',
    # Direct comparisons
    'better than cpm',
    ' vs ',
    ' vs.',
    'better than',
    'best hardness for',
    # Individual steel "history and properties" — consistently have comparison charts
    'history and properties',
    'history, properties',
    # Posts explicitly about data topics
    'corrosion resistance',
    'maximizing edge retention',
    'edge retention of',
    'toughness of',
    'properties of',
    # "Testing X" or "X tested"
    'testing ',       # "Testing Erasteel...", "Testing Cold Forged..."
    ' tested',
    # High-value named steel announcement posts with test data
    'cpm magnacut',
    'magnamax',
    'apexultra',
    "pop's procut",
    # Titles with "best X steel" — usually compare multiple
    'best high toughness',
    'best high wear',
    'new steel ',     # "New Steel Bohler M398..."
    'still the best',
    # Corrosion/toughness/edge in title = almost always data
    'corrosion vs',
    'toughness vs',
    'edge retention vs',
]

# Hard exclude: even if a title matches above, skip if it also has these
TITLE_EXCLUDE = [
    'how to heat treat',
    'austenitizing',
    'annealing',
    'thermal cycle',
    'quenching oil',
    'salt pot',
    'forge welding',
    'blade show',
    'book',
    'interview',
    'podcast',
    'moran vs loveless',
    'niagara specialty',
    'buderus steel mill',
    'straightening',
    'knife design',
    'stress riser',
    'handle',
    'wootz',
    'damascus pattern',
    'making procut',
    'knife broke',
    'can you tell the difference',
    'learn from bad',
    '3 times knifemakers',
    'frank j richtig',
    'cold forging',
    'magnet heat treating',
    'sharpness vs cutting',
    'does sharpening',
    'how to pick the best',
]

# Body must also contain at least one of these hard numeric/test signals
# to confirm there's real data (not just a mention of testing)
BODY_DATA_SIGNALS = [
    'ft-lb', 'ft lb', 'ft/lb',
    'catra', 'tcc',
    'charpy',
    'salt spray', 'salt fog',
    ' rc ', ' hrc ',
    'inches of rope',
    'total cutting',
    'ft. lbs',
    'joules',
    'rockwell c',
]


def get(url, retries=3):
    for i in range(retries):
        try:
            r = requests.get(url, headers=HEADERS, timeout=20)
            if r.status_code == 200:
                return r
        except Exception as e:
            print(f"  Fetch error {url}: {e}")
        time.sleep(1.5)
    return None


def is_data_post(title, body_text):
    # NOTE: Larrin posts all his test data as IMAGES not text, so body text
    # won't contain ft-lb or TCC numbers. Rely on title signals only.
    title_lower = title.lower()

    # Hard exclude by title first
    for sig in TITLE_EXCLUDE:
        if sig in title_lower:
            # Exception: "history and properties" beats "how to heat treat"
            # (single-steel posts often combine both and have real comparison charts)
            if sig == 'how to heat treat' and ('history' in title_lower or 'properties' in title_lower):
                break
            return False, f"excluded: {sig}"

    # Must match at least one title include signal
    for sig in TITLE_INCLUDE:
        if sig in title_lower:
            return True, f"title: '{sig}'"

    return False, "no title signal"


def get_all_post_urls():
    """Crawl the blog archive to get all post URLs (pages 1-30)."""
    posts = set()
    consecutive_empty = 0
    for page in range(1, 35):
        url = BASE if page == 1 else f"{BASE}/page/{page}/"
        print(f"  Archive page {page}: {url}")
        r = get(url)
        if not r or r.status_code == 404:
            consecutive_empty += 1
            if consecutive_empty >= 2:
                break
            continue
        consecutive_empty = 0
        soup = BeautifulSoup(r.text, 'html.parser')
        new_found = 0
        for a in soup.find_all('a', href=True):
            href = a['href']
            if re.match(r'https://knifesteelnerds\.com/20\d\d/\d\d/\d\d/[^#?]+/?$', href):
                clean = href.rstrip('/')
                if clean not in posts:
                    posts.add(clean)
                    new_found += 1
        print(f"    +{new_found} new posts (total: {len(posts)})")
        if new_found == 0 and page > 5:
            break
        time.sleep(0.4)
    return posts


def process_post(post_url):
    """Fetch post, decide if it's a data post, extract images + text context."""
    r = get(post_url)
    if not r:
        return None

    soup = BeautifulSoup(r.text, 'html.parser')

    title_el = soup.find('h1', class_=re.compile(r'entry-title|post-title')) or soup.find('h1')
    title = title_el.get_text(strip=True) if title_el else post_url.split('/')[-2]

    content_el = soup.find('div', class_=re.compile(r'entry-content|post-content'))
    if not content_el:
        content_el = soup

    body_text = content_el.get_text(separator=' ', strip=True)

    is_data, reason = is_data_post(title, body_text)
    if not is_data:
        return None

    # Extract images (only from wp-content/uploads, skip icons/logos)
    images = []
    seen = set()
    for img in content_el.find_all('img'):
        src = img.get('src', '') or img.get('data-src', '')
        if not src:
            continue
        src = urljoin(post_url, src)
        # Get full-size (strip -WxH suffix)
        src_full = re.sub(r'-\d+x\d+(\.[a-zA-Z]+)$', r'\1', src)
        for candidate in [src_full, src]:
            if 'wp-content/uploads' in candidate and candidate not in seen:
                if not any(x in candidate.lower() for x in ['avatar', 'logo', 'icon', 'favicon', 'cropped-']):
                    images.append(candidate)
                    seen.add(candidate)
                    break

    return {
        'url': post_url,
        'title': title,
        'reason': reason,
        'body_text': body_text[:4000],  # keep first 4000 chars as context for vision
        'images': images,
    }


def slugify(url):
    slug = url.split('knifesteelnerds.com/')[-1].strip('/')
    slug = re.sub(r'[^\w-]', '-', slug)[:80]
    return slug


def download_image(img_url, dest):
    if dest.exists():
        return True
    try:
        r = requests.get(img_url, headers=HEADERS, timeout=30, stream=True)
        if r.status_code == 200:
            dest.parent.mkdir(parents=True, exist_ok=True)
            with open(dest, 'wb') as f:
                for chunk in r.iter_content(8192):
                    f.write(chunk)
            return True
    except Exception as e:
        print(f"    Error downloading {img_url}: {e}")
    return False


def phase1():
    """Collect data posts, download images, save manifest."""
    OUT_DIR.mkdir(exist_ok=True)
    manifest_path = OUT_DIR / "manifest.json"

    print("=== PHASE 1: Crawling blog archive ===")
    all_urls = get_all_post_urls()
    print(f"Found {len(all_urls)} total posts\n")

    data_posts = []
    for i, url in enumerate(sorted(all_urls)):
        sys.stdout.write(f"\r[{i+1}/{len(all_urls)}] Checking: {url[-60:]:<60}")
        sys.stdout.flush()
        result = process_post(url)
        if result:
            data_posts.append(result)
            print(f"\n  ✓ DATA POST: {result['title'][:70]} ({result['reason']}) — {len(result['images'])} images")
        time.sleep(0.3)

    print(f"\n\nFound {len(data_posts)} data posts out of {len(all_urls)} total.\n")

    # Download images
    print("=== Downloading images ===")
    for post in data_posts:
        slug = slugify(post['url'])
        post_dir = OUT_DIR / slug
        downloaded = []
        for img_url in post['images']:
            fname = img_url.split('/')[-1].split('?')[0]
            dest = post_dir / fname
            if download_image(img_url, dest):
                downloaded.append({
                    'url': img_url,
                    'local': str(dest.relative_to(OUT_DIR)),
                })
                print(f"  + {slug[:40]}/{fname}")
        post['downloaded_images'] = downloaded
        time.sleep(0.2)

    # Save manifest (without full body_text to keep it readable)
    manifest = []
    for post in data_posts:
        manifest.append({
            'url': post['url'],
            'title': post['title'],
            'reason': post['reason'],
            'body_preview': post['body_text'][:500],
            'images': post['downloaded_images'],
        })

    with open(manifest_path, 'w') as f:
        json.dump(manifest, f, indent=2)

    # Also save full context for phase 2 (includes full body_text)
    with open(OUT_DIR / "posts_with_context.json", 'w') as f:
        json.dump(data_posts, f, indent=2)

    total_images = sum(len(p['downloaded_images']) for p in data_posts)
    print(f"\n=== Phase 1 done ===")
    print(f"Data posts: {len(data_posts)}")
    print(f"Images downloaded: {total_images}")
    print(f"Manifest: {manifest_path}")


if __name__ == "__main__":
    phase1()
