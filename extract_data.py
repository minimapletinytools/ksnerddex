"""
Phase 2: Run Claude vision on each image (with its post's text as context)
to extract steel test data, then aggregate into a CSV spreadsheet.

Outputs: ksn_images/extracted_data.json  +  ksn_steel_data.csv
"""
import os, json, base64, time, re, csv
from pathlib import Path
import anthropic

OUT_DIR = Path(__file__).parent / "ksn_images"
CSV_OUT = Path(__file__).parent / "ksn_steel_data.csv"

client = anthropic.Anthropic()

# ─── Vision prompt ───────────────────────────────────────────────────────────

SYSTEM_PROMPT = """You are a specialist data-extraction assistant for Larrin Thomas's knife steel testing data from knifesteelnerds.com.

Your job: look at an image (chart, table, graph, or diagram from a KSN blog post) and extract EVERY steel data point you can find.

Return a JSON object with this structure:
{
  "has_data": true/false,
  "data_type": one of: "ratings_table" | "catra_chart" | "toughness_chart" | "corrosion_table" | "composition_table" | "hardness_chart" | "other_data" | "no_data",
  "steels": [
    {
      "name": "steel name exactly as shown",
      "hardness_rc": number or null,
      "toughness_rating": number or null,       // 1-12 scale from ratings tables
      "edge_retention_rating": number or null,  // 1-12 scale from ratings tables
      "corrosion_rating": number or null,       // 1-12 scale from ratings tables
      "toughness_ft_lbs": number or null,       // raw Charpy value in ft-lbs
      "catra_tcc_mm": number or null,           // raw CATRA TCC in mm (Total Cutting Capability)
      "catra_tcc_relative": number or null,     // relative TCC if not in mm (e.g. ratio or index)
      "corrosion_rating_raw": string or null,   // e.g. "passed", "failed", number of hours, rust percentage
      "notes": string or null                   // any qualifier: hardness level, heat treatment, etc.
    }
  ],
  "image_notes": "brief description of what this image shows"
}

Rules:
- Extract ALL steels visible, even if only one data point is available for them.
- For CATRA charts: the Y axis is usually TCC in mm — read the bar/dot height precisely.
- For toughness charts: the Y axis is usually ft-lbs — read each bar/dot value.
- For ratings tables: look for 1-12 scale columns (Toughness, Edge Retention, Corrosion Resistance).
- If values are shown as a range or at multiple hardness levels, include each as a separate entry with different hardness_rc.
- If the image is a composition table, microstructure photo, metallurgy diagram, or has no quantitative steel-vs-steel data, set has_data=false.
- Return ONLY valid JSON, no markdown, no explanation."""

def encode_image(path: Path) -> str:
    with open(path, "rb") as f:
        return base64.standard_b64encode(f.read()).decode("utf-8")

def get_media_type(path: Path) -> str:
    ext = path.suffix.lower()
    return {"jpg": "image/jpeg", "jpeg": "image/jpeg", "png": "image/png",
            "gif": "image/gif", "webp": "image/webp"}.get(ext.lstrip('.'), "image/jpeg")

def extract_from_image(img_path: Path, post_title: str, post_body: str) -> dict:
    """Send one image to Claude vision and get structured data back."""
    try:
        img_data = encode_image(img_path)
        media_type = get_media_type(img_path)
    except Exception as e:
        return {"error": str(e), "has_data": False}

    context = f"Post: \"{post_title}\"\n\nPost excerpt:\n{post_body[:1500]}"

    try:
        response = client.messages.create(
            model="claude-opus-4-8",
            max_tokens=1500,
            system=SYSTEM_PROMPT,
            messages=[{
                "role": "user",
                "content": [
                    {
                        "type": "text",
                        "text": f"Extract all steel data from this image.\n\nContext from the blog post:\n{context}"
                    },
                    {
                        "type": "image",
                        "source": {
                            "type": "base64",
                            "media_type": media_type,
                            "data": img_data,
                        },
                    }
                ],
            }],
        )
        raw = response.content[0].text.strip()
        # Strip markdown fences if present
        raw = re.sub(r'^```(?:json)?\s*', '', raw)
        raw = re.sub(r'\s*```$', '', raw)
        return json.loads(raw)
    except json.JSONDecodeError as e:
        return {"error": f"JSON parse error: {e}", "has_data": False, "raw": raw}
    except Exception as e:
        return {"error": str(e), "has_data": False}

def main():
    # Load manifest
    manifest_path = OUT_DIR / "posts_with_context.json"
    with open(manifest_path) as f:
        posts = json.load(f)

    # Load toughness database table (already parsed HTML)
    tdb_path = OUT_DIR / "toughness_database_table.json"
    toughness_db = None
    if tdb_path.exists():
        with open(tdb_path) as f:
            toughness_db = json.load(f)

    extracted_path = OUT_DIR / "extracted_data.json"
    # Resume from previous run if exists
    if extracted_path.exists():
        with open(extracted_path) as f:
            all_results = json.load(f)
        # Only count non-error results as done (so errors get retried)
        all_results = [r for r in all_results if not r.get("error")]
        done_imgs = {r["image_path"] for r in all_results}
        print(f"Resuming — already have {len(done_imgs)} successful extractions")
    else:
        all_results = []
        done_imgs = set()

    # Process each image
    total_imgs = sum(len(p.get("downloaded_images", [])) for p in posts)
    processed = 0

    for post in posts:
        imgs = post.get("downloaded_images", [])
        if not imgs:
            continue
        title = post["title"]
        body = post.get("body_text", "")

        for img_info in imgs:
            local = img_info.get("local", "")
            img_path = OUT_DIR / local
            img_path_str = str(img_path)

            if img_path_str in done_imgs:
                processed += 1
                continue

            if not img_path.exists():
                print(f"  MISSING: {local}")
                continue

            processed += 1
            print(f"[{processed}/{total_imgs}] {title[:45]:<45} | {img_path.name[:35]}")

            result = extract_from_image(img_path, title, body)
            result["image_path"] = img_path_str
            result["image_name"] = img_path.name
            result["post_title"] = title
            result["post_url"] = post["url"]
            all_results.append(result)

            # Save after every image (so we can resume)
            with open(extracted_path, "w") as f:
                json.dump(all_results, f, indent=2)

            # Rate limiting
            time.sleep(0.3)

    print(f"\nVision extraction complete: {len(all_results)} images processed")

    # ─── Aggregate into CSV ────────────────────────────────────────────────────
    print("\nAggregating steel data...")

    # Collect all per-steel records
    records = {}  # steel_name -> best data dict

    def update_record(name, **kwargs):
        name = name.strip()
        if not name or len(name) < 2:
            return
        if name not in records:
            records[name] = {"steel": name}
        r = records[name]
        for k, v in kwargs.items():
            if v is not None and (k not in r or r[k] is None):
                r[k] = v
            # For numeric fields, prefer the more precise/populated value
            elif v is not None and k in r and r[k] is not None:
                # Keep value from ratings tables for rating fields
                pass

    # Ingest vision results
    for result in all_results:
        if not result.get("has_data") or not result.get("steels"):
            continue
        for steel in result["steels"]:
            name = steel.get("name", "")
            if not name:
                continue
            update_record(
                name,
                toughness_rating=steel.get("toughness_rating"),
                edge_retention_rating=steel.get("edge_retention_rating"),
                corrosion_rating=steel.get("corrosion_rating"),
                toughness_ft_lbs=steel.get("toughness_ft_lbs"),
                catra_tcc_mm=steel.get("catra_tcc_mm"),
                catra_tcc_relative=steel.get("catra_tcc_relative"),
                corrosion_rating_raw=steel.get("corrosion_rating_raw"),
                hardness_rc=steel.get("hardness_rc"),
                source_post=result.get("post_title"),
            )

    # Ingest toughness database HTML table
    if toughness_db:
        for row in toughness_db["rows"]:
            name = row.get("Steel", "")
            try:
                ft_lbs = float(row.get("Toughness (ft-lbs)", ""))
            except (ValueError, TypeError):
                ft_lbs = None
            try:
                hrc = float(row.get("Hardness (Rc)", ""))
            except (ValueError, TypeError):
                hrc = None
            if name:
                update_record(name,
                    toughness_ft_lbs=ft_lbs,
                    hardness_rc=hrc,
                    source_post="toughness-database (HTML table)")

    # Write CSV
    all_steels = sorted(records.values(), key=lambda x: x["steel"])
    fields = [
        "steel",
        "toughness_rating", "edge_retention_rating", "corrosion_rating",
        "toughness_ft_lbs", "catra_tcc_mm", "catra_tcc_relative",
        "hardness_rc", "corrosion_rating_raw", "source_post",
    ]
    with open(CSV_OUT, "w", newline="") as f:
        writer = csv.DictWriter(f, fieldnames=fields, extrasaction="ignore")
        writer.writeheader()
        writer.writerows(all_steels)

    print(f"CSV written: {CSV_OUT} ({len(all_steels)} steels)")
    print(f"Extracted data JSON: {extracted_path}")

if __name__ == "__main__":
    main()
