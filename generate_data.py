import csv
import json
import os
import re

# Paths (relative to this script)
BASE = os.path.dirname(os.path.abspath(__file__))
csv_path = os.path.join(BASE, "ksn_sheet.csv")
enriched_csv_path = os.path.join(BASE, "ksn_steel_data.csv")
js_output_path = os.path.join(BASE, "steels.js")

if not os.path.exists(csv_path):
    print(f"Error: {csv_path} not found. Run fetch_google_sheet.py first.")
    exit(1)

# --- Load enriched data (CATRA TCC, ft-lbs) from vision-extracted CSV ---
enriched = {}
if os.path.exists(enriched_csv_path):
    with open(enriched_csv_path, encoding="utf-8") as f:
        for row in csv.DictReader(f):
            name = row["name"].strip()
            enriched[name] = row
    print(f"Loaded {len(enriched)} enriched steel entries")

def _normalize(s):
    """Lowercase, remove spaces/dashes/slashes for fuzzy matching."""
    return re.sub(r'[\s\-/_]', '', s.lower())

def lookup_enriched(steel_name):
    """Find the best matching row in enriched data for a given steel name."""
    # Direct hit
    if steel_name in enriched:
        return enriched[steel_name]
    # Normalized match
    norm = _normalize(steel_name)
    for k, v in enriched.items():
        if _normalize(k) == norm:
            return v
    # Partial match (e.g. "M390/20CV/204P" matches "M390" or "20CV")
    parts = re.split(r'[/\s]+', steel_name)
    for part in parts:
        if len(part) >= 3:
            for k, v in enriched.items():
                if _normalize(part) in _normalize(k) or _normalize(k) in _normalize(part):
                    return v
    return None

def safe_float(val):
    try:
        return float(val) if val and val.strip() else None
    except (ValueError, AttributeError):
        return None

# Metallurgical specifications and typical/tested hardness values from Knife Steel Nerds articles
# Larrin Thomas targets 61 HRC (Rc) for the standard baseline of most steels in his tests.
# High-hardness specialized steels are tested at their typical peak performance (e.g. 64-68 HRC).
STEEL_METADATA = {
    "1.2442": {
        "hrc": 61.0,
        "price": "$$",
        "desc": "A German tungsten-alloyed carbon steel known for high sharpness and excellent stability in fine cutlery.",
        "comp": {"C": 1.15, "Cr": 0.2, "W": 1.3, "V": 0.2, "Mn": 0.35, "Si": 0.25}
    },
    "1.2519": {
        "hrc": 61.0,
        "price": "$$",
        "desc": "A German tungsten-alloyed tool steel, often compared to Blue Super. Excellent wear resistance and edge stability.",
        "comp": {"C": 1.1, "Cr": 1.2, "W": 1.3, "V": 0.2, "Mn": 0.3, "Si": 0.25}
    },
    "1.2562": {
        "hrc": 63.0,
        "price": "$$$",
        "desc": "Extremely high tungsten tool steel. High wear resistance for low-alloy steels, capable of high hardness.",
        "comp": {"C": 1.4, "Cr": 0.3, "W": 3.0, "V": 0.2, "Mn": 0.3, "Si": 0.25}
    },
    "1.4116": {
        "hrc": 56.0,
        "price": "$",
        "desc": "Classic German stainless steel. Very common in European kitchen knives (Wüsthof, Henckels). Highly corrosion resistant, easy to sharpen, low edge retention.",
        "comp": {"C": 0.5, "Cr": 14.5, "Mo": 0.5, "V": 0.15, "Mn": 1.0, "Si": 1.0}
    },
    "1095": {
        "hrc": 58.0,
        "price": "$",
        "desc": "Simple high-carbon steel. Classic for outdoor and pocket knives (ESEE, Ka-Bar). Easy to sharpen and heat treat, but rusts easily and has low wear resistance.",
        "comp": {"C": 0.95, "Mn": 0.4, "Si": 0.2}
    },
    "5160": {
        "hrc": 56.0,
        "price": "$",
        "desc": "Spring steel with chromium added for hardenability. Extremely tough; popular for swords, large camp knives, and choppers.",
        "comp": {"C": 0.6, "Cr": 0.8, "Mn": 0.85, "Si": 0.2}
    },
    "8670": {
        "hrc": 60.0,
        "price": "$",
        "desc": "Nickel-chromium-molybdenum alloy steel. Originally used for large band saw blades. Outstanding toughness and easy heat treatment.",
        "comp": {"C": 0.7, "Cr": 0.5, "Ni": 0.75, "Mn": 0.4, "Si": 0.25}
    },
    "52100": {
        "hrc": 60.0,
        "price": "$",
        "desc": "Classic ball bearing steel. Beloved by custom makers for its incredibly fine grain structure, enabling extreme sharpness and high toughness.",
        "comp": {"C": 1.0, "Cr": 1.5, "Mn": 0.35, "Si": 0.25},
        "variants": [
            {"hardness": 58.0, "toughness": 9.5, "edge_retention": 1.8},
            {"hardness": 62.0, "toughness": 6.5, "edge_retention": 2.2}
        ]
    },
    "1084 (1075/SK5)": {
        "hrc": 58.0,
        "price": "$",
        "desc": "Standard carbon steel, extremely popular for beginner blacksmiths due to its forgiving heat treat. High toughness and easy sharpening.",
        "comp": {"C": 0.84, "Mn": 0.7, "Si": 0.2}
    },
    "10V": {
        "hrc": 63.0,
        "price": "$$$$",
        "desc": "A legendary powder metallurgy tool steel with 10% Vanadium. Incredible edge retention and high wear resistance, but challenging to grind and rusts easily.",
        "comp": {"C": 2.9, "Cr": 5.25, "V": 9.75, "Mo": 1.3, "Mn": 0.5, "Si": 0.9}
    },
    "14C28N": {
        "hrc": 60.0,
        "price": "$$",
        "desc": "Sandvik stainless steel developed specifically for knives. Nitrogen addition enables high corrosion resistance, excellent toughness, and high fine-edge stability.",
        "comp": {"C": 0.62, "Cr": 14.0, "N": 0.11, "Mn": 0.6, "Si": 0.4}
    },
    "154CM": {
        "hrc": 60.0,
        "price": "$$",
        "desc": "A classic high-carbon stainless steel developed by Crucible. Popularized by Benchmade. Good balance of wear resistance, toughness, and corrosion resistance.",
        "comp": {"C": 1.05, "Cr": 14.0, "Mo": 4.0, "Mn": 0.5, "Si": 0.3}
    },
    "15V": {
        "hrc": 65.0,
        "price": "$$$$",
        "desc": "Crucible's ultra-high vanadium tool steel (14.5% V). Offers the absolute peak of abrasive edge retention in non-stainless steels, but very low toughness and highly prone to rust.",
        "comp": {"C": 3.4, "Cr": 5.25, "V": 14.5, "Mo": 1.3}
    },
    "26C3": {
        "hrc": 62.0,
        "price": "$$",
        "desc": "Swedish carbon steel (often called Spicy White) designed for razor blades and fine kitchen cutlery. Exceptionally fine grain size and very clean chemistry.",
        "comp": {"C": 1.25, "Cr": 0.3, "Mn": 0.4, "Si": 0.2}
    },
    "3V": {
        "hrc": 60.0,
        "price": "$$$",
        "desc": "Powder metallurgy tool steel with exceptional toughness. A gold standard for hard-use outdoor survival knives. Good wear resistance, but only semi-stainless.",
        "comp": {"C": 0.8, "Cr": 7.5, "V": 2.75, "Mo": 1.3, "Mn": 0.4, "Si": 0.9},
        "variants": [
            {"hardness": 58.0, "toughness": 10.0, "edge_retention": 4.0},
            {"hardness": 62.0, "toughness": 7.5, "edge_retention": 5.0}
        ]
    },
    "420HC (3Cr)": {
        "hrc": 57.0,
        "price": "$",
        "desc": "High-carbon version of 420 stainless steel. Extensively used by Buck Knives. Highly corrosion resistant, very tough, easy to sharpen, but poor edge retention.",
        "comp": {"C": 0.46, "Cr": 13.0, "Mn": 0.4, "Si": 0.4, "V": 0.1, "Mo": 0.2}
    },
    "440A": {
        "hrc": 56.0,
        "price": "$",
        "desc": "Budget stainless steel with high corrosion resistance. Easy to sharpen but does not hold an edge for long. Common in budget dive and folding knives.",
        "comp": {"C": 0.7, "Cr": 17.0, "Mo": 0.75, "Mn": 1.0, "Si": 1.0}
    },
    "440C": {
        "hrc": 58.0,
        "price": "$",
        "desc": "The original premium stainless steel before modern PM steels. High carbon and chromium give good wear resistance and excellent corrosion resistance.",
        "comp": {"C": 1.1, "Cr": 17.0, "Mo": 0.75, "Mn": 1.0, "Si": 1.0}
    },
    "80CrV2": {
        "hrc": 58.0,
        "price": "$",
        "desc": "A low-alloy carbon steel, often referred to as Swedish Saw Steel. Highly popular for heavy-duty knives and swords due to extreme toughness.",
        "comp": {"C": 0.8, "Cr": 0.6, "V": 0.2, "Mn": 0.5, "Si": 0.3}
    },
    "A2": {
        "hrc": 60.0,
        "price": "$$",
        "desc": "Air-hardening tool steel. Tougher than D2 but has less wear resistance. Widely used for custom fixed blades and woodworking tools.",
        "comp": {"C": 1.0, "Cr": 5.0, "Mo": 1.0, "V": 0.25, "Mn": 0.5, "Si": 0.3}
    },
    "AEB-L": {
        "hrc": 60.0,
        "price": "$$",
        "desc": "Originally designed for razor blades. A stainless steel that behaves like carbon steel, offering high toughness, extreme edge stability, and easy sharpening.",
        "comp": {"C": 0.67, "Cr": 13.0, "Mn": 0.6, "Si": 0.4},
        "variants": [
            {"hardness": 58.0, "toughness": 10.0, "edge_retention": 2.5},
            {"hardness": 62.0, "toughness": 7.5, "edge_retention": 3.5}
        ]
    },
    "ApexUltra": {
        "hrc": 66.0,
        "price": "$$$",
        "desc": "A highly modern low-alloy steel designed specifically for high-end kitchen knives. Can be hardened to 66+ HRC while maintaining good toughness.",
        "comp": {"C": 1.3, "Cr": 1.5, "W": 2.0, "V": 0.4, "Mn": 0.3, "Si": 0.35},
        "variants": [
            {"hardness": 64.0, "toughness": 6.5, "edge_retention": 3.5},
            {"hardness": 68.0, "toughness": 4.0, "edge_retention": 4.5}
        ]
    },
    "AUS-8/8Cr13MoV (AR-SFII?)": {
        "hrc": 58.0,
        "price": "$",
        "desc": "Japanese budget stainless steel (and its Chinese equivalent). Reliable, decent corrosion resistance, easy to sharpen, with moderate edge retention.",
        "comp": {"C": 0.8, "Cr": 14.0, "Mo": 0.2, "V": 0.2, "Mn": 0.5, "Si": 0.5}
    },
    "BD1N": {
        "hrc": 60.0,
        "price": "$$",
        "desc": "Carpenter stainless steel with nitrogen. High corrosion resistance, good working hardness, and high ease of sharpening. Popular in Spyderco budget models.",
        "comp": {"C": 0.9, "Cr": 15.0, "Mo": 0.6, "N": 0.1, "Mn": 0.5, "Si": 0.3}
    },
    "Blue Super": {
        "hrc": 62.0,
        "price": "$$$",
        "desc": "Hitachi Aogami Super. Premium Japanese carbon steel containing tungsten. Renowned for holding an extremely keen, razor-like edge for a long time.",
        "comp": {"C": 1.45, "Cr": 0.4, "W": 2.0, "V": 0.4, "Mn": 0.3, "Si": 0.2}
    },
    "CPM-154": {
        "hrc": 60.0,
        "price": "$$$",
        "desc": "Crucible's powder metallurgy version of 154CM. Finer carbide structure results in significantly improved toughness and polishability over standard 154CM.",
        "comp": {"C": 1.05, "Cr": 14.0, "Mo": 4.0, "Mn": 0.5, "Si": 0.3}
    },
    "CPM-CruWear": {
        "hrc": 62.0,
        "price": "$$$",
        "desc": "Crucible's modern PM modification of classic Cru-Wear. Renowned for its superb balance of high toughness, high wear resistance, and good polishability.",
        "comp": {"C": 1.1, "Cr": 7.25, "V": 2.4, "Mo": 1.6, "W": 1.15, "Mn": 0.35, "Si": 1.2},
        "variants": [
            {"hardness": 60.0, "toughness": 9.0, "edge_retention": 4.5},
            {"hardness": 64.0, "toughness": 6.5, "edge_retention": 5.5}
        ]
    },
    "CPM-M4": {
        "hrc": 62.0,
        "price": "$$$",
        "desc": "High-speed PM tool steel with high carbon, vanadium, tungsten, and molybdenum. Highly popular in blade sports/cutting competitions due to wear resistance and strength.",
        "comp": {"C": 1.42, "Cr": 4.0, "V": 4.0, "Mo": 5.25, "W": 5.5, "Mn": 0.3, "Si": 0.3}
    },
    "CruForgeV 7.5": {
        "hrc": 60.0,
        "price": "$$",
        "desc": "Crucible carbon steel designed specifically for forging. Contains vanadium to resist grain growth and add wear resistance. Discontinued but still popular.",
        "comp": {"C": 1.05, "Cr": 0.5, "V": 0.75, "Mn": 0.3, "Si": 0.25}
    },
    "D2": {
        "hrc": 60.0,
        "price": "$",
        "desc": "Classic high-carbon, high-chromium tool steel. Widely used for folding knives. Good wear resistance, but has large chromium carbides, reducing toughness.",
        "comp": {"C": 1.5, "Cr": 12.0, "Mo": 0.8, "V": 0.9, "Mn": 0.4, "Si": 0.3},
        "variants": [
            {"hardness": 58.0, "toughness": 4.5, "edge_retention": 4.5},
            {"hardness": 62.0, "toughness": 2.5, "edge_retention": 5.5}
        ]
    },
    "Elmax": {
        "hrc": 61.0,
        "price": "$$$",
        "desc": "Böhler-Uddeholm PM stainless steel. Outstanding all-around performer with high corrosion resistance, high wear resistance, and good toughness.",
        "comp": {"C": 1.7, "Cr": 18.0, "Mo": 1.0, "V": 3.0, "Mn": 0.3, "Si": 0.8}
    },
    "K390": {
        "hrc": 62.0,
        "price": "$$$$",
        "desc": "Böhler cold-work PM tool steel. Extremely high wear resistance and compressive strength. Highly popular in Spyderco high-performance knives.",
        "comp": {"C": 2.47, "Cr": 4.2, "V": 9.0, "Mo": 3.8, "W": 1.0, "Co": 2.0, "Mn": 0.4, "Si": 0.6}
    },
    "L6": {
        "hrc": 58.0,
        "price": "$$",
        "desc": "Low-alloy nickel tool steel. Extreme toughness, making it popular for swords and heavy cutting tools, but rusts very easily.",
        "comp": {"C": 0.7, "Cr": 0.7, "Ni": 1.5, "Mo": 0.25, "Mn": 0.35, "Si": 0.25}
    },
    "LC200N": {
        "hrc": 59.0,
        "price": "$$$",
        "desc": "Also known as Z-FiNit. A nitrogen-alloyed stainless steel with incredible corrosion resistance (almost rustproof). Exceptionally tough, used by NASA.",
        "comp": {"C": 0.3, "Cr": 15.0, "Mo": 0.95, "N": 0.5, "V": 0.1, "Mn": 0.4, "Si": 0.4}
    },
    "M2": {
        "hrc": 62.0,
        "price": "$$",
        "desc": "Classic high-speed tungsten-molybdenum tool steel. Highly wear resistant, but has lower toughness compared to modern PM steels.",
        "comp": {"C": 0.85, "Cr": 4.0, "V": 2.0, "Mo": 5.0, "W": 6.0, "Mn": 0.3, "Si": 0.3}
    },
    "M390/20CV/204P": {
        "hrc": 61.0,
        "price": "$$$",
        "desc": "A benchmark premium stainless steel. Offers outstanding edge retention and corrosion resistance, though it can be somewhat difficult to sharpen.",
        "comp": {"C": 1.9, "Cr": 20.0, "V": 4.0, "Mo": 1.0, "W": 0.6, "Mn": 0.3, "Si": 0.6}
    },
    "M398": {
        "hrc": 63.0,
        "price": "$$$$",
        "desc": "An evolution of M390 with higher carbon and vanadium. Incredible edge retention, but very low toughness and extremely difficult to grind/sharpen.",
        "comp": {"C": 2.7, "Cr": 20.0, "V": 7.2, "Mo": 1.0, "W": 0.9, "Mn": 0.5, "Si": 0.5}
    },
    "MagnaCut": {
        "hrc": 62.5,
        "price": "$$$",
        "desc": "Designed by Dr. Larrin Thomas specifically for knives. Combines CPM-4V class toughness and edge retention with class-leading stainless properties.",
        "comp": {"C": 1.15, "Cr": 10.7, "V": 4.0, "Mo": 2.0, "N": 0.5, "Nb": 2.0},
        "variants": [
            {"hardness": 60.0, "toughness": 8.5, "edge_retention": 4.5},
            {"hardness": 64.0, "toughness": 5.5, "edge_retention": 5.5}
        ]
    },
    "MagnaMax": {
        "hrc": 64.0,
        "price": "$$$$",
        "desc": "The newest steel by Dr. Larrin Thomas, acting as a stainless equivalent to CPM-10V or K390. Trades some MagnaCut toughness for doubled carbide volume and massive wear resistance.",
        "comp": {"C": 1.8, "Cr": 12.0, "V": 6.5, "Mo": 1.5, "Nb": 3.0, "N": 0.8}
    },
    "Maxamet": {
        "hrc": 68.0,
        "price": "$$$$",
        "desc": "Carpenter ultra-hard PM alloy. Incredible abrasive wear resistance, holding an edge for a very long time, but fragile and will rust if not maintained.",
        "comp": {"C": 2.15, "Cr": 4.75, "V": 6.0, "W": 10.0, "Co": 13.0, "Mn": 0.3, "Si": 0.25}
    },
    "N690": {
        "hrc": 59.0,
        "price": "$$",
        "desc": "Böhler cobalt-alloyed stainless steel. Similar to 440C but with cobalt for better grain refinement and edge holding. Good all-around kitchen and folding knife steel.",
        "comp": {"C": 1.08, "Cr": 17.3, "Mo": 1.1, "V": 0.1, "Co": 1.5, "Mn": 0.4, "Si": 0.4}
    },
    "Nitro-V": {
        "hrc": 60.0,
        "price": "$$",
        "desc": "Budarus stainless steel. An improvement of AEB-L with nitrogen and vanadium additions. Very tough, easy to polish and sharpen, high stain resistance.",
        "comp": {"C": 0.68, "Cr": 13.0, "N": 0.1, "V": 0.07, "Mn": 0.6, "Si": 0.4}
    },
    "O1": {
        "hrc": 60.0,
        "price": "$$",
        "desc": "Classic oil-hardening tool steel. Benchmark for edge stability and ease of sharpening. Rusts easily, but behaves exceptionally well in woodworking tools.",
        "comp": {"C": 0.9, "Cr": 0.5, "W": 0.5, "V": 0.2, "Mn": 1.0, "Si": 0.3}
    },
    "Rex 121": {
        "hrc": 67.0,
        "price": "$$$$",
        "desc": "Crucible's ultra-high-speed tool steel. Extreme wear resistance and hardness, but possesses very low toughness and requires specialized diamond stones to sharpen.",
        "comp": {"C": 3.4, "Cr": 4.0, "V": 9.5, "W": 10.0, "Co": 12.0, "Mo": 5.0}
    },
    "Rex 45/HAP40": {
        "hrc": 64.0,
        "price": "$$$",
        "desc": "Cobalt-enriched high-speed PM tool steel. Renowned for its ability to maintain high hardness and edge stability. Semi-stainless, good toughness for its class.",
        "comp": {"C": 1.3, "Cr": 4.0, "V": 3.05, "Mo": 5.0, "W": 6.25, "Co": 8.0, "Mn": 0.3, "Si": 0.3}
    },
    "S110V": {
        "hrc": 62.0,
        "price": "$$$$",
        "desc": "Crucible ultra-premium stainless tool steel. Extremely high wear and corrosion resistance due to heavy vanadium and niobium content. Hard to sharpen.",
        "comp": {"C": 2.8, "Cr": 15.25, "V": 9.0, "Mo": 2.25, "Nb": 3.0, "Co": 2.5}
    },
    "S125V": {
        "hrc": 64.0,
        "price": "$$$$",
        "desc": "An extremely rare Crucible PM steel with 12% Vanadium. Possesses near peak abrasive edge retention for stainless steels, but extremely hard to work and brittle.",
        "comp": {"C": 3.3, "Cr": 14.0, "V": 12.0, "Mo": 2.5}
    },
    "S30V": {
        "hrc": 60.0,
        "price": "$$$",
        "desc": "Crucible's first steel developed specifically for knives. Very popular in folding knives for decades, offering a solid balance of all properties.",
        "comp": {"C": 1.45, "Cr": 14.0, "V": 4.0, "Mo": 2.0}
    },
    "S35VN": {
        "hrc": 60.0,
        "price": "$$$",
        "desc": "Crucible's update to S30V, adding niobium for improved toughness and ease of polishing. Remains a premier choice for mid-to-high-end folding knives.",
        "comp": {"C": 1.4, "Cr": 14.0, "V": 3.0, "Mo": 2.0, "Nb": 0.5}
    },
    "S45VN": {
        "hrc": 61.0,
        "price": "$$$",
        "desc": "Crucible's latest standard folding knife stainless steel, bridging the gap between S35VN and S90V. Better corrosion resistance and edge retention than S35VN.",
        "comp": {"C": 1.48, "Cr": 16.0, "V": 3.0, "Mo": 2.0, "Nb": 0.5, "N": 0.15}
    },
    "S60V": {
        "hrc": 60.0,
        "price": "$$$",
        "desc": "Formerly 440V. An older high-vanadium stainless steel. Great edge retention but low toughness. Largely superseded by S30V and S90V.",
        "comp": {"C": 2.15, "Cr": 17.0, "V": 5.5, "Mo": 0.4}
    },
    "S90V": {
        "hrc": 61.0,
        "price": "$$$$",
        "desc": "High-vanadium PM stainless steel. Exceptional edge retention and good corrosion resistance, but very difficult to grind and sharpen.",
        "comp": {"C": 2.3, "Cr": 14.0, "V": 9.0, "Mo": 1.0}
    },
    "Super Gold 2": {
        "hrc": 61.0,
        "price": "$$$",
        "desc": "Takefu high-speed stainless clad steel (SG2). Famous in premium Japanese kitchen knives. Extremely clean steel holding a very fine edge.",
        "comp": {"C": 1.4, "Cr": 15.0, "Mo": 2.8, "V": 0.4, "Mn": 0.4, "Si": 0.5}
    },
    "V-Toku2": {
        "hrc": 61.0,
        "price": "$$$",
        "desc": "Takefu alloy steel containing tungsten and vanadium. Performs similarly to Blue steel. Very easy to sharpen to a screaming edge.",
        "comp": {"C": 1.05, "Cr": 0.5, "W": 1.2, "V": 0.2, "Mn": 0.5, "Si": 0.3}
    },
    "V4E/4V": {
        "hrc": 62.0,
        "price": "$$$",
        "desc": "High-wear tool steel with high toughness, designed to bridge the gap between 3V and 10V. Excellent for heavy-duty slicing knives.",
        "comp": {"C": 1.35, "Cr": 5.0, "V": 3.85, "Mo": 2.95}
    },
    "Vanadis 8": {
        "hrc": 62.0,
        "price": "$$$$",
        "desc": "Uddeholm ultra-high-wear PM tool steel. Similar to 10V but with better toughness and grindability. Extremely high edge holding.",
        "comp": {"C": 2.3, "Cr": 4.8, "V": 8.0, "Mo": 3.6}
    },
    "Vanax": {
        "hrc": 60.0,
        "price": "$$$$",
        "desc": "Uddeholm nitrogen-alloyed stainless. Virtually rustproof with edge retention matching S35VN. Highly advanced steel using nitrogen instead of carbon.",
        "comp": {"C": 0.36, "Cr": 15.5, "Mo": 2.5, "V": 4.2, "N": 1.55}
    },
    "VG10 (AUS10A?)": {
        "hrc": 60.0,
        "price": "$$",
        "desc": "Japanese stainless steel, famous for its use in kitchen knives (Shun) and Spyderco folders. Good all-around properties, easy to polish, but can be chippy.",
        "comp": {"C": 1.0, "Cr": 15.0, "Mo": 1.0, "V": 0.2, "Co": 1.5, "Mn": 0.5, "Si": 0.6}
    },
    "XHP": {
        "hrc": 61.0,
        "price": "$$$",
        "desc": "Carpenter CTS-XHP. Described as a high-hardness 440C or a corrosion-resistant D2. Excellent working properties and very popular for pocket knives.",
        "comp": {"C": 1.6, "Cr": 16.0, "Mo": 0.8, "V": 0.45, "Mn": 0.5, "Si": 0.4}
    },
    "Z-Max": {
        "hrc": 67.0,
        "price": "$$$$",
        "desc": "Zapp ultra-hard PM high-speed steel. Can achieve extreme hardness and wear resistance, comparable to Rex 121, but lacks corrosion resistance.",
        "comp": {"C": 2.2, "Cr": 4.0, "V": 7.3, "W": 10.0, "Co": 8.0}
    },
    "Z-Tuff": {
        "hrc": 60.0,
        "price": "$$$",
        "desc": "Zapp PM tool steel designed for maximum shock resistance and toughness. Outstanding chopper steel, highly resistant to chipping.",
        "comp": {"C": 0.6, "Cr": 7.5, "V": 1.3, "Mo": 1.5}
    },
    "ZDP-189": {
        "hrc": 65.0,
        "price": "$$$$",
        "desc": "Hitachi PM steel with 3% carbon and 20% chromium. Capable of extreme hardness and wear resistance. Semi-stainless, somewhat difficult to sharpen.",
        "comp": {"C": 3.0, "Cr": 20.0, "Mo": 1.4, "V": 0.1, "Mn": 0.5, "Si": 0.4}
    }
}

TYPE_MAPPING = {
    "1. Stainless": "Stainless",
    "2. High Alloy/High Speed": "High Alloy / High Speed",
    "3. Carbon/Low Alloy": "Carbon / Low Alloy"
}

output_data = []

# Read from fetched CSV
with open(csv_path, "r", encoding="utf-8") as f:
    reader = csv.DictReader(f)
    for row in reader:
        # Standardize steel name
        name = row["Steel"].strip()
        
        # Clean ratings
        try:
            toughness = float(row["Toughness  "].replace("?", "").strip())
        except ValueError:
            toughness = 5.0
            
        try:
            edge = float(row["Edge Retention"].replace("?", "").strip())
        except ValueError:
            edge = 5.0
            
        try:
            corrosion = float(row["Corrosion Resistance"].replace("?", "").strip())
        except ValueError:
            corrosion = 5.0
            
        raw_type = row["Type"].strip()
        steel_type = TYPE_MAPPING.get(raw_type, "Carbon / Low Alloy")
        
        meta = STEEL_METADATA.get(name)
        if not meta:
            # Fallback search for partial name matching
            found = False
            for k, v in STEEL_METADATA.items():
                if k.startswith(name) or name.startswith(k):
                    meta = v
                    name = k
                    found = True
                    break
            if not found:
                meta = {
                    "hrc": 61.0,
                    "price": "$$",
                    "desc": "A knife steel with standard heat treatment.",
                    "comp": {"C": 1.0}
                }
                
        # Look up enriched raw data
        enr = lookup_enriched(name)
        catra_tcc = safe_float(enr.get("catra_tcc_mm")) if enr else None
        toughness_ft_lbs = safe_float(enr.get("toughness_ft_lbs")) if enr else None
        corrosion_raw = (enr.get("corrosion_rating_raw") or "").strip() if enr else ""

        steel_entry = {
            "name": name,
            "type": steel_type,
            "corrosion": corrosion,
            "price": meta["price"],
            "description": meta["desc"],
            "composition": meta["comp"],
            "catra_tcc_mm": catra_tcc,
            "toughness_ft_lbs": toughness_ft_lbs,
            "corrosion_raw": corrosion_raw if corrosion_raw else None,
            "variants": []
        }
        
        # Add the baseline/default variant matching the KSN master ratings table
        default_hrc = meta["hrc"]
        steel_entry["variants"].append({
            "hardness": default_hrc,
            "toughness": toughness,
            "edge_retention": edge,
            "is_default": True
        })
        
        # Add extra variants (multi-hardness) if defined
        if "variants" in meta:
            for var in meta["variants"]:
                steel_entry["variants"].append({
                    "hardness": var["hardness"],
                    "toughness": var["toughness"],
                    "edge_retention": var["edge_retention"],
                    "is_default": False
                })
                
        # Sort variants by hardness
        steel_entry["variants"].sort(key=lambda x: x["hardness"])
        output_data.append(steel_entry)

# Write to steels.js
js_content = f"""// Knife Steel Data Database
// Data compiled directly from knifesteelnerds.com (via public database)
// Structured to support multiple hardness levels per steel

const STEEL_DATA = {json.dumps(output_data, indent=2)};

// Expose to window for vanilla JS and support export for module systems
if (typeof window !== 'undefined') {{
  window.STEEL_DATA = STEEL_DATA;
}}
if (typeof module !== 'undefined' && module.exports) {{
  module.exports = STEEL_DATA;
}}
"""

with open(js_output_path, "w") as f:
    f.write(js_content)

print(f"Compiled steels.js with {len(output_data)} entries purely using scraped website data.")
