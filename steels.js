// Knife Steel Data Database
// Data compiled directly from knifesteelnerds.com (via public database)
// Structured to support multiple hardness levels per steel

const STEEL_DATA = [
  {
    "name": "1.2442",
    "type": "Carbon / Low Alloy",
    "corrosion": 0.0,
    "price": "$$",
    "description": "A German tungsten-alloyed carbon steel known for high sharpness and excellent stability in fine cutlery.",
    "composition": {
      "C": 1.15,
      "Cr": 0.2,
      "W": 1.3,
      "V": 0.2,
      "Mn": 0.35,
      "Si": 0.25
    },
    "catra_tcc_mm": 330.0,
    "toughness_ft_lbs": null,
    "corrosion_raw": null,
    "variants": [
      {
        "hardness": 61.0,
        "toughness": 4.5,
        "edge_retention": 2.5,
        "is_default": true
      }
    ]
  },
  {
    "name": "1.2519",
    "type": "Carbon / Low Alloy",
    "corrosion": 0.5,
    "price": "$$",
    "description": "A German tungsten-alloyed tool steel, often compared to Blue Super. Excellent wear resistance and edge stability.",
    "composition": {
      "C": 1.1,
      "Cr": 1.2,
      "W": 1.3,
      "V": 0.2,
      "Mn": 0.3,
      "Si": 0.25
    },
    "catra_tcc_mm": 345.0,
    "toughness_ft_lbs": null,
    "corrosion_raw": null,
    "variants": [
      {
        "hardness": 61.0,
        "toughness": 4.0,
        "edge_retention": 2.5,
        "is_default": true
      }
    ]
  },
  {
    "name": "1.2562",
    "type": "Carbon / Low Alloy",
    "corrosion": 0.0,
    "price": "$$$",
    "description": "Extremely high tungsten tool steel. High wear resistance for low-alloy steels, capable of high hardness.",
    "composition": {
      "C": 1.4,
      "Cr": 0.3,
      "W": 3.0,
      "V": 0.2,
      "Mn": 0.3,
      "Si": 0.25
    },
    "catra_tcc_mm": 355.0,
    "toughness_ft_lbs": 2.5,
    "corrosion_raw": null,
    "variants": [
      {
        "hardness": 63.0,
        "toughness": 2.5,
        "edge_retention": 3.5,
        "is_default": true
      }
    ]
  },
  {
    "name": "1.4116",
    "type": "Stainless",
    "corrosion": 8.0,
    "price": "$",
    "description": "Classic German stainless steel. Very common in European kitchen knives (W\u00fcsthof, Henckels). Highly corrosion resistant, easy to sharpen, low edge retention.",
    "composition": {
      "C": 0.5,
      "Cr": 14.5,
      "Mo": 0.5,
      "V": 0.15,
      "Mn": 1.0,
      "Si": 1.0
    },
    "catra_tcc_mm": null,
    "toughness_ft_lbs": 7.5,
    "corrosion_raw": "8",
    "variants": [
      {
        "hardness": 56.0,
        "toughness": 2.5,
        "edge_retention": 2.5,
        "is_default": true
      }
    ]
  },
  {
    "name": "1095",
    "type": "Carbon / Low Alloy",
    "corrosion": 0.0,
    "price": "$",
    "description": "Simple high-carbon steel. Classic for outdoor and pocket knives (ESEE, Ka-Bar). Easy to sharpen and heat treat, but rusts easily and has low wear resistance.",
    "composition": {
      "C": 0.95,
      "Mn": 0.4,
      "Si": 0.2
    },
    "catra_tcc_mm": 305.0,
    "toughness_ft_lbs": 10.0,
    "corrosion_raw": "Acetic: 0.3, Aqua-Regia: 0.3, Pitting: 0.3",
    "variants": [
      {
        "hardness": 58.0,
        "toughness": 4.5,
        "edge_retention": 1.5,
        "is_default": true
      }
    ]
  },
  {
    "name": "5160",
    "type": "Carbon / Low Alloy",
    "corrosion": 0.5,
    "price": "$",
    "description": "Spring steel with chromium added for hardenability. Extremely tough; popular for swords, large camp knives, and choppers.",
    "composition": {
      "C": 0.6,
      "Cr": 0.8,
      "Mn": 0.85,
      "Si": 0.2
    },
    "catra_tcc_mm": null,
    "toughness_ft_lbs": 45.0,
    "corrosion_raw": "Acetic: 0.8, Aqua-Regia: 0.8, Pitting: 0.8",
    "variants": [
      {
        "hardness": 56.0,
        "toughness": 9.5,
        "edge_retention": 1.5,
        "is_default": true
      }
    ]
  },
  {
    "name": "8670",
    "type": "Carbon / Low Alloy",
    "corrosion": 0.0,
    "price": "$",
    "description": "Nickel-chromium-molybdenum alloy steel. Originally used for large band saw blades. Outstanding toughness and easy heat treatment.",
    "composition": {
      "C": 0.7,
      "Cr": 0.5,
      "Ni": 0.75,
      "Mn": 0.4,
      "Si": 0.25
    },
    "catra_tcc_mm": 265.0,
    "toughness_ft_lbs": 51.0,
    "corrosion_raw": null,
    "variants": [
      {
        "hardness": 60.0,
        "toughness": 10.0,
        "edge_retention": 1.5,
        "is_default": true
      }
    ]
  },
  {
    "name": "52100",
    "type": "Carbon / Low Alloy",
    "corrosion": 0.5,
    "price": "$",
    "description": "Classic ball bearing steel. Beloved by custom makers for its incredibly fine grain structure, enabling extreme sharpness and high toughness.",
    "composition": {
      "C": 1.0,
      "Cr": 1.5,
      "Mn": 0.35,
      "Si": 0.25
    },
    "catra_tcc_mm": 405.0,
    "toughness_ft_lbs": 35.0,
    "corrosion_raw": "Acetic: 1.1, Aqua-Regia: 1.1, Pitting: 0.8",
    "variants": [
      {
        "hardness": 58.0,
        "toughness": 9.5,
        "edge_retention": 1.8,
        "is_default": false
      },
      {
        "hardness": 60.0,
        "toughness": 8.5,
        "edge_retention": 2.0,
        "is_default": true
      },
      {
        "hardness": 62.0,
        "toughness": 6.5,
        "edge_retention": 2.2,
        "is_default": false
      }
    ]
  },
  {
    "name": "1084 (1075/SK5)",
    "type": "Carbon / Low Alloy",
    "corrosion": 0.0,
    "price": "$",
    "description": "Standard carbon steel, extremely popular for beginner blacksmiths due to its forgiving heat treat. High toughness and easy sharpening.",
    "composition": {
      "C": 0.84,
      "Mn": 0.7,
      "Si": 0.2
    },
    "catra_tcc_mm": null,
    "toughness_ft_lbs": 28.0,
    "corrosion_raw": null,
    "variants": [
      {
        "hardness": 58.0,
        "toughness": 8.0,
        "edge_retention": 1.5,
        "is_default": true
      }
    ]
  },
  {
    "name": "10V",
    "type": "High Alloy / High Speed",
    "corrosion": 4.0,
    "price": "$$$$",
    "description": "A legendary powder metallurgy tool steel with 10% Vanadium. Incredible edge retention and high wear resistance, but challenging to grind and rusts easily.",
    "composition": {
      "C": 2.9,
      "Cr": 5.25,
      "V": 9.75,
      "Mo": 1.3,
      "Mn": 0.5,
      "Si": 0.9
    },
    "catra_tcc_mm": 720.0,
    "toughness_ft_lbs": 8.5,
    "corrosion_raw": "Acetic: 4.8, Aqua-Regia: 5.1, Pitting: 6.3",
    "variants": [
      {
        "hardness": 63.0,
        "toughness": 5.0,
        "edge_retention": 8.5,
        "is_default": true
      }
    ]
  },
  {
    "name": "14C28N",
    "type": "Stainless",
    "corrosion": 8.5,
    "price": "$$",
    "description": "Sandvik stainless steel developed specifically for knives. Nitrogen addition enables high corrosion resistance, excellent toughness, and high fine-edge stability.",
    "composition": {
      "C": 0.62,
      "Cr": 14.0,
      "N": 0.11,
      "Mn": 0.6,
      "Si": 0.4
    },
    "catra_tcc_mm": 450.0,
    "toughness_ft_lbs": 27.0,
    "corrosion_raw": "8.0 (24hr test)",
    "variants": [
      {
        "hardness": 60.0,
        "toughness": 9.0,
        "edge_retention": 3.0,
        "is_default": true
      }
    ]
  },
  {
    "name": "154CM",
    "type": "Stainless",
    "corrosion": 7.0,
    "price": "$$",
    "description": "A classic high-carbon stainless steel developed by Crucible. Popularized by Benchmade. Good balance of wear resistance, toughness, and corrosion resistance.",
    "composition": {
      "C": 1.05,
      "Cr": 14.0,
      "Mo": 4.0,
      "Mn": 0.5,
      "Si": 0.3
    },
    "catra_tcc_mm": 120.0,
    "toughness_ft_lbs": 5.0,
    "corrosion_raw": "Acetic: 10.9, Aqua-Regia: 12.4, Pitting: 13.3",
    "variants": [
      {
        "hardness": 60.0,
        "toughness": 3.5,
        "edge_retention": 4.5,
        "is_default": true
      }
    ]
  },
  {
    "name": "15V",
    "type": "High Alloy / High Speed",
    "corrosion": 4.0,
    "price": "$$$$",
    "description": "Crucible's ultra-high vanadium tool steel (14.5% V). Offers the absolute peak of abrasive edge retention in non-stainless steels, but very low toughness and highly prone to rust.",
    "composition": {
      "C": 3.4,
      "Cr": 5.25,
      "V": 14.5,
      "Mo": 1.3
    },
    "catra_tcc_mm": 820.0,
    "toughness_ft_lbs": 3.5,
    "corrosion_raw": null,
    "variants": [
      {
        "hardness": 65.0,
        "toughness": 3.5,
        "edge_retention": 10.0,
        "is_default": true
      }
    ]
  },
  {
    "name": "26C3",
    "type": "Carbon / Low Alloy",
    "corrosion": 0.0,
    "price": "$$",
    "description": "Swedish carbon steel (often called Spicy White) designed for razor blades and fine kitchen cutlery. Exceptionally fine grain size and very clean chemistry.",
    "composition": {
      "C": 1.25,
      "Cr": 0.3,
      "Mn": 0.4,
      "Si": 0.2
    },
    "catra_tcc_mm": 400.0,
    "toughness_ft_lbs": 13.0,
    "corrosion_raw": null,
    "variants": [
      {
        "hardness": 62.0,
        "toughness": 6.0,
        "edge_retention": 2.0,
        "is_default": true
      }
    ]
  },
  {
    "name": "3V",
    "type": "High Alloy / High Speed",
    "corrosion": 5.5,
    "price": "$$$",
    "description": "Powder metallurgy tool steel with exceptional toughness. A gold standard for hard-use outdoor survival knives. Good wear resistance, but only semi-stainless.",
    "composition": {
      "C": 0.8,
      "Cr": 7.5,
      "V": 2.75,
      "Mo": 1.3,
      "Mn": 0.4,
      "Si": 0.9
    },
    "catra_tcc_mm": 126.0,
    "toughness_ft_lbs": 65.0,
    "corrosion_raw": null,
    "variants": [
      {
        "hardness": 58.0,
        "toughness": 10.0,
        "edge_retention": 4.0,
        "is_default": false
      },
      {
        "hardness": 60.0,
        "toughness": 9.0,
        "edge_retention": 4.5,
        "is_default": true
      },
      {
        "hardness": 62.0,
        "toughness": 7.5,
        "edge_retention": 5.0,
        "is_default": false
      }
    ]
  },
  {
    "name": "420HC (3Cr)",
    "type": "Stainless",
    "corrosion": 8.0,
    "price": "$",
    "description": "High-carbon version of 420 stainless steel. Extensively used by Buck Knives. Highly corrosion resistant, very tough, easy to sharpen, but poor edge retention.",
    "composition": {
      "C": 0.46,
      "Cr": 13.0,
      "Mn": 0.4,
      "Si": 0.4,
      "V": 0.1,
      "Mo": 0.2
    },
    "catra_tcc_mm": 310.0,
    "toughness_ft_lbs": null,
    "corrosion_raw": "Acetic: 13.0, Aqua-Regia: 13.0, Pitting: 13.0",
    "variants": [
      {
        "hardness": 57.0,
        "toughness": 9.0,
        "edge_retention": 2.5,
        "is_default": true
      }
    ]
  },
  {
    "name": "440A",
    "type": "Stainless",
    "corrosion": 8.5,
    "price": "$",
    "description": "Budget stainless steel with high corrosion resistance. Easy to sharpen but does not hold an edge for long. Common in budget dive and folding knives.",
    "composition": {
      "C": 0.7,
      "Cr": 17.0,
      "Mo": 0.75,
      "Mn": 1.0,
      "Si": 1.0
    },
    "catra_tcc_mm": null,
    "toughness_ft_lbs": null,
    "corrosion_raw": "Acetic: 14.0, Aqua-Regia: 14.1, Pitting: 14.7",
    "variants": [
      {
        "hardness": 56.0,
        "toughness": 3.5,
        "edge_retention": 3.5,
        "is_default": true
      }
    ]
  },
  {
    "name": "440C",
    "type": "Stainless",
    "corrosion": 7.5,
    "price": "$",
    "description": "The original premium stainless steel before modern PM steels. High carbon and chromium give good wear resistance and excellent corrosion resistance.",
    "composition": {
      "C": 1.1,
      "Cr": 17.0,
      "Mo": 0.75,
      "Mn": 1.0,
      "Si": 1.0
    },
    "catra_tcc_mm": 100.0,
    "toughness_ft_lbs": 11.0,
    "corrosion_raw": "Acetic: 12.2, Aqua-Regia: 12.3, Pitting: 12.8",
    "variants": [
      {
        "hardness": 58.0,
        "toughness": 3.5,
        "edge_retention": 4.5,
        "is_default": true
      }
    ]
  },
  {
    "name": "80CrV2",
    "type": "Carbon / Low Alloy",
    "corrosion": 0.0,
    "price": "$",
    "description": "A low-alloy carbon steel, often referred to as Swedish Saw Steel. Highly popular for heavy-duty knives and swords due to extreme toughness.",
    "composition": {
      "C": 0.8,
      "Cr": 0.6,
      "V": 0.2,
      "Mn": 0.5,
      "Si": 0.3
    },
    "catra_tcc_mm": 360.0,
    "toughness_ft_lbs": 38.0,
    "corrosion_raw": null,
    "variants": [
      {
        "hardness": 58.0,
        "toughness": 8.0,
        "edge_retention": 1.5,
        "is_default": true
      }
    ]
  },
  {
    "name": "A2",
    "type": "High Alloy / High Speed",
    "corrosion": 3.0,
    "price": "$$",
    "description": "Air-hardening tool steel. Tougher than D2 but has less wear resistance. Widely used for custom fixed blades and woodworking tools.",
    "composition": {
      "C": 1.0,
      "Cr": 5.0,
      "Mo": 1.0,
      "V": 0.25,
      "Mn": 0.5,
      "Si": 0.3
    },
    "catra_tcc_mm": 85.0,
    "toughness_ft_lbs": 15.0,
    "corrosion_raw": "Acetic: 4.4, Aqua-Regia: 4.8, Pitting: 9.1",
    "variants": [
      {
        "hardness": 60.0,
        "toughness": 6.5,
        "edge_retention": 2.5,
        "is_default": true
      }
    ]
  },
  {
    "name": "AEB-L",
    "type": "Stainless",
    "corrosion": 7.0,
    "price": "$$",
    "description": "Originally designed for razor blades. A stainless steel that behaves like carbon steel, offering high toughness, extreme edge stability, and easy sharpening.",
    "composition": {
      "C": 0.67,
      "Cr": 13.0,
      "Mn": 0.6,
      "Si": 0.4
    },
    "catra_tcc_mm": 55.0,
    "toughness_ft_lbs": 37.5,
    "corrosion_raw": "4.0 (24hr test)",
    "variants": [
      {
        "hardness": 58.0,
        "toughness": 10.0,
        "edge_retention": 2.5,
        "is_default": false
      },
      {
        "hardness": 60.0,
        "toughness": 9.0,
        "edge_retention": 3.0,
        "is_default": true
      },
      {
        "hardness": 62.0,
        "toughness": 7.5,
        "edge_retention": 3.5,
        "is_default": false
      }
    ]
  },
  {
    "name": "ApexUltra",
    "type": "Carbon / Low Alloy",
    "corrosion": 0.5,
    "price": "$$$",
    "description": "A highly modern low-alloy steel designed specifically for high-end kitchen knives. Can be hardened to 66+ HRC while maintaining good toughness.",
    "composition": {
      "C": 1.3,
      "Cr": 1.5,
      "W": 2.0,
      "V": 0.4,
      "Mn": 0.3,
      "Si": 0.35
    },
    "catra_tcc_mm": 490.0,
    "toughness_ft_lbs": 7.0,
    "corrosion_raw": null,
    "variants": [
      {
        "hardness": 64.0,
        "toughness": 6.5,
        "edge_retention": 3.5,
        "is_default": false
      },
      {
        "hardness": 66.0,
        "toughness": 5.5,
        "edge_retention": 4.0,
        "is_default": true
      },
      {
        "hardness": 68.0,
        "toughness": 4.0,
        "edge_retention": 4.5,
        "is_default": false
      }
    ]
  },
  {
    "name": "AUS-8/8Cr13MoV (AR-SFII?)",
    "type": "Stainless",
    "corrosion": 7.0,
    "price": "$",
    "description": "Japanese budget stainless steel (and its Chinese equivalent). Reliable, decent corrosion resistance, easy to sharpen, with moderate edge retention.",
    "composition": {
      "C": 0.8,
      "Cr": 14.0,
      "Mo": 0.2,
      "V": 0.2,
      "Mn": 0.5,
      "Si": 0.5
    },
    "catra_tcc_mm": null,
    "toughness_ft_lbs": 17.0,
    "corrosion_raw": null,
    "variants": [
      {
        "hardness": 58.0,
        "toughness": 6.0,
        "edge_retention": 3.0,
        "is_default": true
      }
    ]
  },
  {
    "name": "BD1N",
    "type": "Stainless",
    "corrosion": 8.5,
    "price": "$$",
    "description": "Carpenter stainless steel with nitrogen. High corrosion resistance, good working hardness, and high ease of sharpening. Popular in Spyderco budget models.",
    "composition": {
      "C": 0.9,
      "Cr": 15.0,
      "Mo": 0.6,
      "N": 0.1,
      "Mn": 0.5,
      "Si": 0.3
    },
    "catra_tcc_mm": 390.0,
    "toughness_ft_lbs": null,
    "corrosion_raw": "Acetic: 13.0, Aqua-Regia: 13.0, Pitting: 13.5",
    "variants": [
      {
        "hardness": 60.0,
        "toughness": 3.5,
        "edge_retention": 3.5,
        "is_default": true
      }
    ]
  },
  {
    "name": "Blue Super",
    "type": "Carbon / Low Alloy",
    "corrosion": 0.0,
    "price": "$$$",
    "description": "Hitachi Aogami Super. Premium Japanese carbon steel containing tungsten. Renowned for holding an extremely keen, razor-like edge for a long time.",
    "composition": {
      "C": 1.45,
      "Cr": 0.4,
      "W": 2.0,
      "V": 0.4,
      "Mn": 0.3,
      "Si": 0.2
    },
    "catra_tcc_mm": 470.0,
    "toughness_ft_lbs": null,
    "corrosion_raw": null,
    "variants": [
      {
        "hardness": 62.0,
        "toughness": 2.5,
        "edge_retention": 3.5,
        "is_default": true
      }
    ]
  },
  {
    "name": "CPM-154",
    "type": "Stainless",
    "corrosion": 7.0,
    "price": "$$$",
    "description": "Crucible's powder metallurgy version of 154CM. Finer carbide structure results in significantly improved toughness and polishability over standard 154CM.",
    "composition": {
      "C": 1.05,
      "Cr": 14.0,
      "Mo": 4.0,
      "Mn": 0.5,
      "Si": 0.3
    },
    "catra_tcc_mm": 470.0,
    "toughness_ft_lbs": 5.5,
    "corrosion_raw": "6.0 (24hr test)",
    "variants": [
      {
        "hardness": 60.0,
        "toughness": 5.0,
        "edge_retention": 4.5,
        "is_default": true
      }
    ]
  },
  {
    "name": "CPM-CruWear",
    "type": "High Alloy / High Speed",
    "corrosion": 5.5,
    "price": "$$$",
    "description": "Crucible's modern PM modification of classic Cru-Wear. Renowned for its superb balance of high toughness, high wear resistance, and good polishability.",
    "composition": {
      "C": 1.1,
      "Cr": 7.25,
      "V": 2.4,
      "Mo": 1.6,
      "W": 1.15,
      "Mn": 0.35,
      "Si": 1.2
    },
    "catra_tcc_mm": 520.0,
    "toughness_ft_lbs": 30.0,
    "corrosion_raw": null,
    "variants": [
      {
        "hardness": 60.0,
        "toughness": 9.0,
        "edge_retention": 4.5,
        "is_default": false
      },
      {
        "hardness": 62.0,
        "toughness": 8.0,
        "edge_retention": 5.0,
        "is_default": true
      },
      {
        "hardness": 64.0,
        "toughness": 6.5,
        "edge_retention": 5.5,
        "is_default": false
      }
    ]
  },
  {
    "name": "CPM-M4",
    "type": "High Alloy / High Speed",
    "corrosion": 4.0,
    "price": "$$$",
    "description": "High-speed PM tool steel with high carbon, vanadium, tungsten, and molybdenum. Highly popular in blade sports/cutting competitions due to wear resistance and strength.",
    "composition": {
      "C": 1.42,
      "Cr": 4.0,
      "V": 4.0,
      "Mo": 5.25,
      "W": 5.5,
      "Mn": 0.3,
      "Si": 0.3
    },
    "catra_tcc_mm": 530.0,
    "toughness_ft_lbs": 17.0,
    "corrosion_raw": null,
    "variants": [
      {
        "hardness": 62.0,
        "toughness": 6.5,
        "edge_retention": 6.0,
        "is_default": true
      }
    ]
  },
  {
    "name": "CruForgeV 7.5",
    "type": "Carbon / Low Alloy",
    "corrosion": 0.0,
    "price": "$$",
    "description": "Crucible carbon steel designed specifically for forging. Contains vanadium to resist grain growth and add wear resistance. Discontinued but still popular.",
    "composition": {
      "C": 1.05,
      "Cr": 0.5,
      "V": 0.75,
      "Mn": 0.3,
      "Si": 0.25
    },
    "catra_tcc_mm": 290.0,
    "toughness_ft_lbs": 5.0,
    "corrosion_raw": null,
    "variants": [
      {
        "hardness": 60.0,
        "toughness": 7.5,
        "edge_retention": 2.5,
        "is_default": true
      }
    ]
  },
  {
    "name": "D2",
    "type": "High Alloy / High Speed",
    "corrosion": 4.5,
    "price": "$",
    "description": "Classic high-carbon, high-chromium tool steel. Widely used for folding knives. Good wear resistance, but has large chromium carbides, reducing toughness.",
    "composition": {
      "C": 1.5,
      "Cr": 12.0,
      "Mo": 0.8,
      "V": 0.9,
      "Mn": 0.4,
      "Si": 0.3
    },
    "catra_tcc_mm": 124.0,
    "toughness_ft_lbs": 7.0,
    "corrosion_raw": "Acetic: 6.8, Aqua-Regia: 7.0, Pitting: 8.2",
    "variants": [
      {
        "hardness": 58.0,
        "toughness": 4.5,
        "edge_retention": 4.5,
        "is_default": false
      },
      {
        "hardness": 60.0,
        "toughness": 3.5,
        "edge_retention": 5.0,
        "is_default": true
      },
      {
        "hardness": 62.0,
        "toughness": 2.5,
        "edge_retention": 5.5,
        "is_default": false
      }
    ]
  },
  {
    "name": "Elmax",
    "type": "Stainless",
    "corrosion": 8.0,
    "price": "$$$",
    "description": "B\u00f6hler-Uddeholm PM stainless steel. Outstanding all-around performer with high corrosion resistance, high wear resistance, and good toughness.",
    "composition": {
      "C": 1.7,
      "Cr": 18.0,
      "Mo": 1.0,
      "V": 3.0,
      "Mn": 0.3,
      "Si": 0.8
    },
    "catra_tcc_mm": 142.0,
    "toughness_ft_lbs": 10.5,
    "corrosion_raw": "Acetic: 11.4, Aqua-Regia: 11.4, Pitting: 13.5",
    "variants": [
      {
        "hardness": 61.0,
        "toughness": 4.0,
        "edge_retention": 5.5,
        "is_default": true
      }
    ]
  },
  {
    "name": "K390",
    "type": "High Alloy / High Speed",
    "corrosion": 4.0,
    "price": "$$$$",
    "description": "B\u00f6hler cold-work PM tool steel. Extremely high wear resistance and compressive strength. Highly popular in Spyderco high-performance knives.",
    "composition": {
      "C": 2.47,
      "Cr": 4.2,
      "V": 9.0,
      "Mo": 3.8,
      "W": 1.0,
      "Co": 2.0,
      "Mn": 0.4,
      "Si": 0.6
    },
    "catra_tcc_mm": 685.0,
    "toughness_ft_lbs": 7.0,
    "corrosion_raw": "Acetic: 4.9, Aqua-Regia: 5.5, Pitting: 6.1",
    "variants": [
      {
        "hardness": 62.0,
        "toughness": 5.5,
        "edge_retention": 7.5,
        "is_default": true
      }
    ]
  },
  {
    "name": "L6",
    "type": "Carbon / Low Alloy",
    "corrosion": 0.5,
    "price": "$$",
    "description": "Low-alloy nickel tool steel. Extreme toughness, making it popular for swords and heavy cutting tools, but rusts very easily.",
    "composition": {
      "C": 0.7,
      "Cr": 0.7,
      "Ni": 1.5,
      "Mo": 0.25,
      "Mn": 0.35,
      "Si": 0.25
    },
    "catra_tcc_mm": null,
    "toughness_ft_lbs": 45.0,
    "corrosion_raw": null,
    "variants": [
      {
        "hardness": 58.0,
        "toughness": 8.0,
        "edge_retention": 1.5,
        "is_default": true
      }
    ]
  },
  {
    "name": "LC200N",
    "type": "Stainless",
    "corrosion": 10.0,
    "price": "$$$",
    "description": "Also known as Z-FiNit. A nitrogen-alloyed stainless steel with incredible corrosion resistance (almost rustproof). Exceptionally tough, used by NASA.",
    "composition": {
      "C": 0.3,
      "Cr": 15.0,
      "Mo": 0.95,
      "N": 0.5,
      "V": 0.1,
      "Mn": 0.4,
      "Si": 0.4
    },
    "catra_tcc_mm": 415.0,
    "toughness_ft_lbs": 33.0,
    "corrosion_raw": "10.0 (24hr test)",
    "variants": [
      {
        "hardness": 59.0,
        "toughness": 8.5,
        "edge_retention": 3.0,
        "is_default": true
      }
    ]
  },
  {
    "name": "M2",
    "type": "High Alloy / High Speed",
    "corrosion": 4.0,
    "price": "$$",
    "description": "Classic high-speed tungsten-molybdenum tool steel. Highly wear resistant, but has lower toughness compared to modern PM steels.",
    "composition": {
      "C": 0.85,
      "Cr": 4.0,
      "V": 2.0,
      "Mo": 5.0,
      "W": 6.0,
      "Mn": 0.3,
      "Si": 0.3
    },
    "catra_tcc_mm": 505.0,
    "toughness_ft_lbs": 4.0,
    "corrosion_raw": null,
    "variants": [
      {
        "hardness": 62.0,
        "toughness": 5.0,
        "edge_retention": 4.0,
        "is_default": true
      }
    ]
  },
  {
    "name": "M390/20CV/204P",
    "type": "Stainless",
    "corrosion": 9.0,
    "price": "$$$",
    "description": "A benchmark premium stainless steel. Offers outstanding edge retention and corrosion resistance, though it can be somewhat difficult to sharpen.",
    "composition": {
      "C": 1.9,
      "Cr": 20.0,
      "V": 4.0,
      "Mo": 1.0,
      "W": 0.6,
      "Mn": 0.3,
      "Si": 0.6
    },
    "catra_tcc_mm": 169.0,
    "toughness_ft_lbs": 4.0,
    "corrosion_raw": "9",
    "variants": [
      {
        "hardness": 61.0,
        "toughness": 3.5,
        "edge_retention": 6.5,
        "is_default": true
      }
    ]
  },
  {
    "name": "M398",
    "type": "Stainless",
    "corrosion": 8.0,
    "price": "$$$$",
    "description": "An evolution of M390 with higher carbon and vanadium. Incredible edge retention, but very low toughness and extremely difficult to grind/sharpen.",
    "composition": {
      "C": 2.7,
      "Cr": 20.0,
      "V": 7.2,
      "Mo": 1.0,
      "W": 0.9,
      "Mn": 0.5,
      "Si": 0.5
    },
    "catra_tcc_mm": 700.0,
    "toughness_ft_lbs": 4.5,
    "corrosion_raw": "8",
    "variants": [
      {
        "hardness": 63.0,
        "toughness": 2.5,
        "edge_retention": 9.0,
        "is_default": true
      }
    ]
  },
  {
    "name": "MagnaCut",
    "type": "Stainless",
    "corrosion": 9.5,
    "price": "$$$",
    "description": "Designed by Dr. Larrin Thomas specifically for knives. Combines CPM-4V class toughness and edge retention with class-leading stainless properties.",
    "composition": {
      "C": 1.15,
      "Cr": 10.7,
      "V": 4.0,
      "Mo": 2.0,
      "N": 0.5,
      "Nb": 2.0
    },
    "catra_tcc_mm": 580.0,
    "toughness_ft_lbs": 20.0,
    "corrosion_raw": "9.5",
    "variants": [
      {
        "hardness": 60.0,
        "toughness": 8.5,
        "edge_retention": 4.5,
        "is_default": false
      },
      {
        "hardness": 62.5,
        "toughness": 7.0,
        "edge_retention": 5.0,
        "is_default": true
      },
      {
        "hardness": 64.0,
        "toughness": 5.5,
        "edge_retention": 5.5,
        "is_default": false
      }
    ]
  },
  {
    "name": "MagnaMax",
    "type": "Stainless",
    "corrosion": 9.5,
    "price": "$$$$",
    "description": "The newest steel by Dr. Larrin Thomas, acting as a stainless equivalent to CPM-10V or K390. Trades some MagnaCut toughness for doubled carbide volume and massive wear resistance.",
    "composition": {
      "C": 1.8,
      "Cr": 12.0,
      "V": 6.5,
      "Mo": 1.5,
      "Nb": 3.0,
      "N": 0.8
    },
    "catra_tcc_mm": null,
    "toughness_ft_lbs": 12.3,
    "corrosion_raw": "visual coupon - qualitative",
    "variants": [
      {
        "hardness": 64.0,
        "toughness": 5.5,
        "edge_retention": 7.5,
        "is_default": true
      }
    ]
  },
  {
    "name": "Maxamet",
    "type": "High Alloy / High Speed",
    "corrosion": 4.5,
    "price": "$$$$",
    "description": "Carpenter ultra-hard PM alloy. Incredible abrasive wear resistance, holding an edge for a very long time, but fragile and will rust if not maintained.",
    "composition": {
      "C": 2.15,
      "Cr": 4.75,
      "V": 6.0,
      "W": 10.0,
      "Co": 13.0,
      "Mn": 0.3,
      "Si": 0.25
    },
    "catra_tcc_mm": 1010.0,
    "toughness_ft_lbs": 3.0,
    "corrosion_raw": "Acetic: 6.7, Aqua-Regia: 7.1, Pitting: 11.8",
    "variants": [
      {
        "hardness": 68.0,
        "toughness": 2.0,
        "edge_retention": 11.0,
        "is_default": true
      }
    ]
  },
  {
    "name": "N690",
    "type": "Stainless",
    "corrosion": 8.0,
    "price": "$$",
    "description": "B\u00f6hler cobalt-alloyed stainless steel. Similar to 440C but with cobalt for better grain refinement and edge holding. Good all-around kitchen and folding knife steel.",
    "composition": {
      "C": 1.08,
      "Cr": 17.3,
      "Mo": 1.1,
      "V": 0.1,
      "Co": 1.5,
      "Mn": 0.4,
      "Si": 0.4
    },
    "catra_tcc_mm": 118.0,
    "toughness_ft_lbs": 5.0,
    "corrosion_raw": "Acetic: 12.2, Aqua-Regia: 12.3, Pitting: 12.8",
    "variants": [
      {
        "hardness": 59.0,
        "toughness": 3.5,
        "edge_retention": 4.5,
        "is_default": true
      }
    ]
  },
  {
    "name": "Nitro-V",
    "type": "Stainless",
    "corrosion": 7.0,
    "price": "$$",
    "description": "Budarus stainless steel. An improvement of AEB-L with nitrogen and vanadium additions. Very tough, easy to polish and sharpen, high stain resistance.",
    "composition": {
      "C": 0.68,
      "Cr": 13.0,
      "N": 0.1,
      "V": 0.07,
      "Mn": 0.6,
      "Si": 0.4
    },
    "catra_tcc_mm": 410.0,
    "toughness_ft_lbs": 8.5,
    "corrosion_raw": "Acetic: 11.5, Aqua-Regia: 11.5, Pitting: 11.5",
    "variants": [
      {
        "hardness": 60.0,
        "toughness": 7.5,
        "edge_retention": 3.0,
        "is_default": true
      }
    ]
  },
  {
    "name": "O1",
    "type": "Carbon / Low Alloy",
    "corrosion": 0.5,
    "price": "$$",
    "description": "Classic oil-hardening tool steel. Benchmark for edge stability and ease of sharpening. Rusts easily, but behaves exceptionally well in woodworking tools.",
    "composition": {
      "C": 0.9,
      "Cr": 0.5,
      "W": 0.5,
      "V": 0.2,
      "Mn": 1.0,
      "Si": 0.3
    },
    "catra_tcc_mm": 270.0,
    "toughness_ft_lbs": 15.0,
    "corrosion_raw": "Acetic: 0.5, Aqua-Regia: 0.5, Pitting: 0.5",
    "variants": [
      {
        "hardness": 60.0,
        "toughness": 4.5,
        "edge_retention": 2.0,
        "is_default": true
      }
    ]
  },
  {
    "name": "Rex 121",
    "type": "High Alloy / High Speed",
    "corrosion": 3.5,
    "price": "$$$$",
    "description": "Crucible's ultra-high-speed tool steel. Extreme wear resistance and hardness, but possesses very low toughness and requires specialized diamond stones to sharpen.",
    "composition": {
      "C": 3.4,
      "Cr": 4.0,
      "V": 9.5,
      "W": 10.0,
      "Co": 12.0,
      "Mo": 5.0
    },
    "catra_tcc_mm": 1130.0,
    "toughness_ft_lbs": 2.5,
    "corrosion_raw": null,
    "variants": [
      {
        "hardness": 67.0,
        "toughness": 1.0,
        "edge_retention": 12.0,
        "is_default": true
      }
    ]
  },
  {
    "name": "Rex 45/HAP40",
    "type": "High Alloy / High Speed",
    "corrosion": 4.0,
    "price": "$$$",
    "description": "Cobalt-enriched high-speed PM tool steel. Renowned for its ability to maintain high hardness and edge stability. Semi-stainless, good toughness for its class.",
    "composition": {
      "C": 1.3,
      "Cr": 4.0,
      "V": 3.05,
      "Mo": 5.0,
      "W": 6.25,
      "Co": 8.0,
      "Mn": 0.3,
      "Si": 0.3
    },
    "catra_tcc_mm": null,
    "toughness_ft_lbs": null,
    "corrosion_raw": null,
    "variants": [
      {
        "hardness": 64.0,
        "toughness": 4.5,
        "edge_retention": 6.0,
        "is_default": true
      }
    ]
  },
  {
    "name": "S110V",
    "type": "Stainless",
    "corrosion": 9.0,
    "price": "$$$$",
    "description": "Crucible ultra-premium stainless tool steel. Extremely high wear and corrosion resistance due to heavy vanadium and niobium content. Hard to sharpen.",
    "composition": {
      "C": 2.8,
      "Cr": 15.25,
      "V": 9.0,
      "Mo": 2.25,
      "Nb": 3.0,
      "Co": 2.5
    },
    "catra_tcc_mm": 740.0,
    "toughness_ft_lbs": 4.1,
    "corrosion_raw": "9.5 (24hr test)",
    "variants": [
      {
        "hardness": 62.0,
        "toughness": 3.0,
        "edge_retention": 8.0,
        "is_default": true
      }
    ]
  },
  {
    "name": "S125V",
    "type": "Stainless",
    "corrosion": 7.5,
    "price": "$$$$",
    "description": "An extremely rare Crucible PM steel with 12% Vanadium. Possesses near peak abrasive edge retention for stainless steels, but extremely hard to work and brittle.",
    "composition": {
      "C": 3.3,
      "Cr": 14.0,
      "V": 12.0,
      "Mo": 2.5
    },
    "catra_tcc_mm": 800.0,
    "toughness_ft_lbs": 3.0,
    "corrosion_raw": "Acetic: 12.8, Aqua-Regia: 13.4, Pitting: 16.5",
    "variants": [
      {
        "hardness": 64.0,
        "toughness": 2.5,
        "edge_retention": 9.5,
        "is_default": true
      }
    ]
  },
  {
    "name": "S30V",
    "type": "Stainless",
    "corrosion": 7.5,
    "price": "$$$",
    "description": "Crucible's first steel developed specifically for knives. Very popular in folding knives for decades, offering a solid balance of all properties.",
    "composition": {
      "C": 1.45,
      "Cr": 14.0,
      "V": 4.0,
      "Mo": 2.0
    },
    "catra_tcc_mm": 149.0,
    "toughness_ft_lbs": 5.5,
    "corrosion_raw": "Acetic: 10.9, Aqua-Regia: 11.1, Pitting: 11.1",
    "variants": [
      {
        "hardness": 60.0,
        "toughness": 4.0,
        "edge_retention": 6.0,
        "is_default": true
      }
    ]
  },
  {
    "name": "S35VN",
    "type": "Stainless",
    "corrosion": 7.5,
    "price": "$$$",
    "description": "Crucible's update to S30V, adding niobium for improved toughness and ease of polishing. Remains a premier choice for mid-to-high-end folding knives.",
    "composition": {
      "C": 1.4,
      "Cr": 14.0,
      "V": 3.0,
      "Mo": 2.0,
      "Nb": 0.5
    },
    "catra_tcc_mm": 132.0,
    "toughness_ft_lbs": 6.0,
    "corrosion_raw": "7.5 (24hr test)",
    "variants": [
      {
        "hardness": 60.0,
        "toughness": 5.0,
        "edge_retention": 5.0,
        "is_default": true
      }
    ]
  },
  {
    "name": "S45VN",
    "type": "Stainless",
    "corrosion": 8.0,
    "price": "$$$",
    "description": "Crucible's latest standard folding knife stainless steel, bridging the gap between S35VN and S90V. Better corrosion resistance and edge retention than S35VN.",
    "composition": {
      "C": 1.48,
      "Cr": 16.0,
      "V": 3.0,
      "Mo": 2.0,
      "Nb": 0.5,
      "N": 0.15
    },
    "catra_tcc_mm": 555.0,
    "toughness_ft_lbs": 6.5,
    "corrosion_raw": "8.5",
    "variants": [
      {
        "hardness": 61.0,
        "toughness": 4.0,
        "edge_retention": 5.5,
        "is_default": true
      }
    ]
  },
  {
    "name": "S60V",
    "type": "Stainless",
    "corrosion": 7.0,
    "price": "$$$",
    "description": "Formerly 440V. An older high-vanadium stainless steel. Great edge retention but low toughness. Largely superseded by S30V and S90V.",
    "composition": {
      "C": 2.15,
      "Cr": 17.0,
      "V": 5.5,
      "Mo": 0.4
    },
    "catra_tcc_mm": 625.0,
    "toughness_ft_lbs": 8.0,
    "corrosion_raw": "7",
    "variants": [
      {
        "hardness": 60.0,
        "toughness": 3.5,
        "edge_retention": 7.0,
        "is_default": true
      }
    ]
  },
  {
    "name": "S90V",
    "type": "Stainless",
    "corrosion": 7.5,
    "price": "$$$$",
    "description": "High-vanadium PM stainless steel. Exceptional edge retention and good corrosion resistance, but very difficult to grind and sharpen.",
    "composition": {
      "C": 2.3,
      "Cr": 14.0,
      "V": 9.0,
      "Mo": 1.0
    },
    "catra_tcc_mm": 760.0,
    "toughness_ft_lbs": 4.5,
    "corrosion_raw": "5.0 (24hr test)",
    "variants": [
      {
        "hardness": 61.0,
        "toughness": 3.5,
        "edge_retention": 9.0,
        "is_default": true
      }
    ]
  },
  {
    "name": "Super Gold 2",
    "type": "Stainless",
    "corrosion": 7.5,
    "price": "$$$",
    "description": "Takefu high-speed stainless clad steel (SG2). Famous in premium Japanese kitchen knives. Extremely clean steel holding a very fine edge.",
    "composition": {
      "C": 1.4,
      "Cr": 15.0,
      "Mo": 2.8,
      "V": 0.4,
      "Mn": 0.4,
      "Si": 0.5
    },
    "catra_tcc_mm": null,
    "toughness_ft_lbs": null,
    "corrosion_raw": "7.9",
    "variants": [
      {
        "hardness": 61.0,
        "toughness": 4.0,
        "edge_retention": 5.0,
        "is_default": true
      }
    ]
  },
  {
    "name": "V-Toku2",
    "type": "Carbon / Low Alloy",
    "corrosion": 0.0,
    "price": "$$$",
    "description": "Takefu alloy steel containing tungsten and vanadium. Performs similarly to Blue steel. Very easy to sharpen to a screaming edge.",
    "composition": {
      "C": 1.05,
      "Cr": 0.5,
      "W": 1.2,
      "V": 0.2,
      "Mn": 0.5,
      "Si": 0.3
    },
    "catra_tcc_mm": 400.0,
    "toughness_ft_lbs": 13.0,
    "corrosion_raw": null,
    "variants": [
      {
        "hardness": 61.0,
        "toughness": 5.5,
        "edge_retention": 2.0,
        "is_default": true
      }
    ]
  },
  {
    "name": "V4E/4V",
    "type": "High Alloy / High Speed",
    "corrosion": 4.0,
    "price": "$$$",
    "description": "High-wear tool steel with high toughness, designed to bridge the gap between 3V and 10V. Excellent for heavy-duty slicing knives.",
    "composition": {
      "C": 1.35,
      "Cr": 5.0,
      "V": 3.85,
      "Mo": 2.95
    },
    "catra_tcc_mm": null,
    "toughness_ft_lbs": null,
    "corrosion_raw": null,
    "variants": [
      {
        "hardness": 62.0,
        "toughness": 7.0,
        "edge_retention": 5.0,
        "is_default": true
      }
    ]
  },
  {
    "name": "Vanadis 8",
    "type": "High Alloy / High Speed",
    "corrosion": 4.0,
    "price": "$$$$",
    "description": "Uddeholm ultra-high-wear PM tool steel. Similar to 10V but with better toughness and grindability. Extremely high edge holding.",
    "composition": {
      "C": 2.3,
      "Cr": 4.8,
      "V": 8.0,
      "Mo": 3.6
    },
    "catra_tcc_mm": 670.0,
    "toughness_ft_lbs": 13.0,
    "corrosion_raw": "Acetic: 5.3, Aqua-Regia: 5.8, Pitting: 9.3",
    "variants": [
      {
        "hardness": 62.0,
        "toughness": 6.0,
        "edge_retention": 7.5,
        "is_default": true
      }
    ]
  },
  {
    "name": "Vanax",
    "type": "Stainless",
    "corrosion": 10.0,
    "price": "$$$$",
    "description": "Uddeholm nitrogen-alloyed stainless. Virtually rustproof with edge retention matching S35VN. Highly advanced steel using nitrogen instead of carbon.",
    "composition": {
      "C": 0.36,
      "Cr": 15.5,
      "Mo": 2.5,
      "V": 4.2,
      "N": 1.55
    },
    "catra_tcc_mm": 540.0,
    "toughness_ft_lbs": 11.0,
    "corrosion_raw": "Acetic: 18.2, Aqua-Regia: 18.2, Pitting: 20.2",
    "variants": [
      {
        "hardness": 60.0,
        "toughness": 5.0,
        "edge_retention": 5.5,
        "is_default": true
      }
    ]
  },
  {
    "name": "VG10 (AUS10A?)",
    "type": "Stainless",
    "corrosion": 7.5,
    "price": "$$",
    "description": "Japanese stainless steel, famous for its use in kitchen knives (Shun) and Spyderco folders. Good all-around properties, easy to polish, but can be chippy.",
    "composition": {
      "C": 1.0,
      "Cr": 15.0,
      "Mo": 1.0,
      "V": 0.2,
      "Co": 1.5,
      "Mn": 0.5,
      "Si": 0.6
    },
    "catra_tcc_mm": null,
    "toughness_ft_lbs": 8.0,
    "corrosion_raw": null,
    "variants": [
      {
        "hardness": 60.0,
        "toughness": 4.0,
        "edge_retention": 4.5,
        "is_default": true
      }
    ]
  },
  {
    "name": "XHP",
    "type": "Stainless",
    "corrosion": 6.5,
    "price": "$$$",
    "description": "Carpenter CTS-XHP. Described as a high-hardness 440C or a corrosion-resistant D2. Excellent working properties and very popular for pocket knives.",
    "composition": {
      "C": 1.6,
      "Cr": 16.0,
      "Mo": 0.8,
      "V": 0.45,
      "Mn": 0.5,
      "Si": 0.4
    },
    "catra_tcc_mm": 570.0,
    "toughness_ft_lbs": 9.5,
    "corrosion_raw": "Acetic: 9.6, Aqua-Regia: 9.9, Pitting: 11.2",
    "variants": [
      {
        "hardness": 61.0,
        "toughness": 5.0,
        "edge_retention": 5.5,
        "is_default": true
      }
    ]
  },
  {
    "name": "Z-Max",
    "type": "High Alloy / High Speed",
    "corrosion": 4.0,
    "price": "$$$$",
    "description": "Zapp ultra-hard PM high-speed steel. Can achieve extreme hardness and wear resistance, comparable to Rex 121, but lacks corrosion resistance.",
    "composition": {
      "C": 2.2,
      "Cr": 4.0,
      "V": 7.3,
      "W": 10.0,
      "Co": 8.0
    },
    "catra_tcc_mm": 910.0,
    "toughness_ft_lbs": 4.5,
    "corrosion_raw": null,
    "variants": [
      {
        "hardness": 67.0,
        "toughness": 3.5,
        "edge_retention": 10.0,
        "is_default": true
      }
    ]
  },
  {
    "name": "Z-Tuff",
    "type": "High Alloy / High Speed",
    "corrosion": 5.5,
    "price": "$$$",
    "description": "Zapp PM tool steel designed for maximum shock resistance and toughness. Outstanding chopper steel, highly resistant to chipping.",
    "composition": {
      "C": 0.6,
      "Cr": 7.5,
      "V": 1.3,
      "Mo": 1.5
    },
    "catra_tcc_mm": 315.0,
    "toughness_ft_lbs": 70.0,
    "corrosion_raw": null,
    "variants": [
      {
        "hardness": 60.0,
        "toughness": 10.0,
        "edge_retention": 2.5,
        "is_default": true
      }
    ]
  },
  {
    "name": "ZDP-189",
    "type": "High Alloy / High Speed",
    "corrosion": 5.0,
    "price": "$$$$",
    "description": "Hitachi PM steel with 3% carbon and 20% chromium. Capable of extreme hardness and wear resistance. Semi-stainless, somewhat difficult to sharpen.",
    "composition": {
      "C": 3.0,
      "Cr": 20.0,
      "Mo": 1.4,
      "V": 0.1,
      "Mn": 0.5,
      "Si": 0.4
    },
    "catra_tcc_mm": 685.0,
    "toughness_ft_lbs": 4.0,
    "corrosion_raw": "Acetic: 6.8, Aqua-Regia: 7.1, Pitting: 9.1",
    "variants": [
      {
        "hardness": 65.0,
        "toughness": 2.0,
        "edge_retention": 8.0,
        "is_default": true
      }
    ]
  }
];

// Expose to window for vanilla JS and support export for module systems
if (typeof window !== 'undefined') {
  window.STEEL_DATA = STEEL_DATA;
}
if (typeof module !== 'undefined' && module.exports) {
  module.exports = STEEL_DATA;
}
