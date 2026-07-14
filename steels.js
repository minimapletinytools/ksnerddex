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
    "variants": [
      {
        "hardness": 60,
        "is_default": false,
        "catra_tcc_mm": 415
      },
      {
        "hardness": 61.0,
        "toughness": 4.5,
        "edge_retention": 2.5,
        "is_default": true
      },
      {
        "hardness": 63,
        "is_default": false,
        "toughness_ft_lbs": 8
      },
      {
        "hardness": 63.5,
        "is_default": false,
        "catra_tcc_mm": 325
      },
      {
        "hardness": 64,
        "is_default": false,
        "catra_tcc_mm": 330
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
    "variants": [
      {
        "hardness": 61.0,
        "toughness": 4.0,
        "edge_retention": 2.5,
        "is_default": true
      },
      {
        "hardness": 63,
        "is_default": false,
        "catra_tcc_mm": 345.0,
        "toughness_ft_lbs": 8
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
    "variants": [
      {
        "hardness": 63.0,
        "toughness": 2.5,
        "edge_retention": 3.5,
        "is_default": true
      },
      {
        "hardness": 65,
        "is_default": false,
        "catra_tcc_mm": 350
      },
      {
        "hardness": 66.5,
        "is_default": false,
        "toughness_ft_lbs": 5
      },
      {
        "hardness": 67,
        "is_default": false,
        "catra_tcc_mm": 355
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
    "variants": [
      {
        "hardness": 56.0,
        "toughness": 2.5,
        "edge_retention": 2.5,
        "is_default": true
      },
      {
        "hardness": 57,
        "is_default": false,
        "toughness_ft_lbs": 8
      },
      {
        "hardness": 57.5,
        "is_default": false,
        "toughness_ft_lbs": 7.5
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
    "variants": [
      {
        "hardness": 57.5,
        "is_default": false,
        "toughness_ft_lbs": 10
      },
      {
        "hardness": 58.0,
        "toughness": 4.5,
        "edge_retention": 1.5,
        "is_default": true
      },
      {
        "hardness": 63.0,
        "is_default": false,
        "catra_tcc_mm": 300.0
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
    "variants": [
      {
        "hardness": 56.0,
        "toughness": 9.5,
        "edge_retention": 1.5,
        "is_default": true
      },
      {
        "hardness": 59,
        "is_default": false,
        "toughness_ft_lbs": 45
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
    "variants": [
      {
        "hardness": 60.0,
        "toughness": 10.0,
        "edge_retention": 1.5,
        "is_default": true
      },
      {
        "hardness": 60.0,
        "is_default": false,
        "catra_tcc_mm": 265,
        "toughness_ft_lbs": 51
      },
      {
        "hardness": 61,
        "is_default": false,
        "catra_tcc_mm": 270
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
        "hardness": 60.0,
        "is_default": false,
        "catra_tcc_mm": 325.0
      },
      {
        "hardness": 61,
        "is_default": false,
        "toughness_ft_lbs": 35
      },
      {
        "hardness": 61.5,
        "is_default": false,
        "catra_tcc_mm": 335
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
    "variants": [
      {
        "hardness": 58.0,
        "toughness": 8.0,
        "edge_retention": 1.5,
        "is_default": true
      },
      {
        "hardness": 60,
        "is_default": false,
        "toughness_ft_lbs": 28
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
    "variants": [
      {
        "hardness": 63.0,
        "toughness": 5.0,
        "edge_retention": 8.5,
        "is_default": true
      },
      {
        "hardness": 63,
        "is_default": false,
        "catra_tcc_mm": 700
      },
      {
        "hardness": 64,
        "is_default": false,
        "catra_tcc_mm": 795
      },
      {
        "hardness": 65,
        "is_default": false,
        "catra_tcc_mm": 800,
        "toughness_ft_lbs": 8.0
      },
      {
        "hardness": 65.5,
        "is_default": false,
        "toughness_ft_lbs": 7
      },
      {
        "hardness": 66,
        "is_default": false,
        "toughness_ft_lbs": 8
      },
      {
        "hardness": 67,
        "is_default": false,
        "toughness_ft_lbs": 6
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
    "variants": [
      {
        "hardness": 57,
        "is_default": false,
        "catra_tcc_mm": 450
      },
      {
        "hardness": 60.0,
        "toughness": 9.0,
        "edge_retention": 3.0,
        "is_default": true
      },
      {
        "hardness": 60.0,
        "is_default": false,
        "toughness_ft_lbs": 24.5
      },
      {
        "hardness": 60.5,
        "is_default": false,
        "toughness_ft_lbs": 27
      },
      {
        "hardness": 62,
        "is_default": false,
        "catra_tcc_mm": 445
      },
      {
        "hardness": 63,
        "is_default": false,
        "catra_tcc_mm": 435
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
    "variants": [
      {
        "hardness": 59.5,
        "is_default": false,
        "toughness_ft_lbs": 6.5
      },
      {
        "hardness": 60.0,
        "toughness": 3.5,
        "edge_retention": 4.5,
        "is_default": true
      },
      {
        "hardness": 60.0,
        "is_default": false,
        "toughness_ft_lbs": 7.5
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
    "variants": [
      {
        "hardness": 61.0,
        "is_default": false,
        "catra_tcc_mm": 877.5
      },
      {
        "hardness": 64.5,
        "is_default": false,
        "toughness_ft_lbs": 3
      },
      {
        "hardness": 65.0,
        "toughness": 3.5,
        "edge_retention": 10.0,
        "is_default": true
      },
      {
        "hardness": 65.0,
        "is_default": false,
        "catra_tcc_mm": 825,
        "toughness_ft_lbs": 5
      },
      {
        "hardness": 67,
        "is_default": false,
        "toughness_ft_lbs": 2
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
    "variants": [
      {
        "hardness": 60.5,
        "is_default": false,
        "toughness_ft_lbs": 13
      },
      {
        "hardness": 61,
        "is_default": false,
        "catra_tcc_mm": 400
      },
      {
        "hardness": 62.0,
        "toughness": 6.0,
        "edge_retention": 2.0,
        "is_default": true
      },
      {
        "hardness": 64,
        "is_default": false,
        "catra_tcc_mm": 300
      },
      {
        "hardness": 65,
        "is_default": false,
        "catra_tcc_mm": 295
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
    "variants": [
      {
        "hardness": 58.0,
        "toughness": 10.0,
        "edge_retention": 4.0,
        "is_default": false
      },
      {
        "hardness": 59,
        "is_default": false,
        "toughness_ft_lbs": 38
      },
      {
        "hardness": 60.0,
        "toughness": 9.0,
        "edge_retention": 4.5,
        "is_default": true
      },
      {
        "hardness": 60,
        "is_default": false,
        "toughness_ft_lbs": 35
      },
      {
        "hardness": 61,
        "is_default": false,
        "catra_tcc_mm": 457.5,
        "toughness_ft_lbs": 34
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
    "variants": [
      {
        "hardness": 57.0,
        "toughness": 9.0,
        "edge_retention": 2.5,
        "is_default": true
      },
      {
        "hardness": 57.1,
        "is_default": false,
        "toughness_ft_lbs": 40.5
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
    "variants": [
      {
        "hardness": 56,
        "is_default": false,
        "catra_tcc_mm": 425
      },
      {
        "hardness": 57,
        "is_default": false,
        "catra_tcc_mm": 425
      },
      {
        "hardness": 58.0,
        "toughness": 3.5,
        "edge_retention": 4.5,
        "is_default": true
      },
      {
        "hardness": 58,
        "is_default": false,
        "toughness_ft_lbs": 11
      },
      {
        "hardness": 59,
        "is_default": false,
        "catra_tcc_mm": 430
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
    "variants": [
      {
        "hardness": 57,
        "is_default": false,
        "catra_tcc_mm": 360
      },
      {
        "hardness": 58.0,
        "toughness": 8.0,
        "edge_retention": 1.5,
        "is_default": true
      },
      {
        "hardness": 60.5,
        "is_default": false,
        "toughness_ft_lbs": 38
      },
      {
        "hardness": 61,
        "is_default": false,
        "catra_tcc_mm": 275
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
    "variants": [
      {
        "hardness": 59.5,
        "is_default": false,
        "toughness_ft_lbs": 17
      },
      {
        "hardness": 60.0,
        "toughness": 6.5,
        "edge_retention": 2.5,
        "is_default": true
      },
      {
        "hardness": 60.0,
        "is_default": false,
        "toughness_ft_lbs": 21
      },
      {
        "hardness": 61.0,
        "is_default": false,
        "toughness_ft_lbs": 15.0
      },
      {
        "hardness": 62.0,
        "is_default": false,
        "catra_tcc_mm": 345.0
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
        "hardness": 60.0,
        "is_default": false,
        "toughness_ft_lbs": 34.5
      },
      {
        "hardness": 61.1,
        "is_default": false,
        "catra_tcc_mm": 370,
        "toughness_ft_lbs": 32
      },
      {
        "hardness": 61.5,
        "is_default": false,
        "toughness_ft_lbs": 17.25
      },
      {
        "hardness": 62.0,
        "toughness": 7.5,
        "edge_retention": 3.5,
        "is_default": false
      },
      {
        "hardness": 62,
        "is_default": false,
        "catra_tcc_mm": 375,
        "toughness_ft_lbs": 28.0
      },
      {
        "hardness": 62.5,
        "is_default": false,
        "toughness_ft_lbs": 19.5
      },
      {
        "hardness": 63,
        "is_default": false,
        "toughness_ft_lbs": 18
      },
      {
        "hardness": 64,
        "is_default": false,
        "catra_tcc_mm": 410,
        "toughness_ft_lbs": 12.0
      },
      {
        "hardness": 64.5,
        "is_default": false,
        "catra_tcc_mm": 390,
        "toughness_ft_lbs": 16.5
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
        "hardness": 66.5,
        "is_default": false,
        "toughness_ft_lbs": 7
      },
      {
        "hardness": 67,
        "is_default": false,
        "catra_tcc_mm": 490
      },
      {
        "hardness": 68.0,
        "toughness": 4.0,
        "edge_retention": 4.5,
        "is_default": false
      },
      {
        "hardness": 72,
        "is_default": false,
        "catra_tcc_mm": 490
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
    "variants": [
      {
        "hardness": 60.0,
        "toughness": 3.5,
        "edge_retention": 3.5,
        "is_default": true
      },
      {
        "hardness": 60,
        "is_default": false,
        "catra_tcc_mm": 390
      },
      {
        "hardness": 61,
        "is_default": false,
        "catra_tcc_mm": 400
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
    "variants": [
      {
        "hardness": 62.0,
        "toughness": 2.5,
        "edge_retention": 3.5,
        "is_default": true
      },
      {
        "hardness": 65.0,
        "is_default": false,
        "catra_tcc_mm": 400.0
      },
      {
        "hardness": 66.5,
        "is_default": false,
        "toughness_ft_lbs": 5
      },
      {
        "hardness": 67,
        "is_default": false,
        "catra_tcc_mm": 335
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
    "variants": [
      {
        "hardness": 59,
        "is_default": false,
        "catra_tcc_mm": 470
      },
      {
        "hardness": 59.5,
        "is_default": false,
        "toughness_ft_lbs": 22
      },
      {
        "hardness": 60.0,
        "toughness": 5.0,
        "edge_retention": 4.5,
        "is_default": true
      },
      {
        "hardness": 61,
        "is_default": false,
        "catra_tcc_mm": 460
      },
      {
        "hardness": 64,
        "is_default": false,
        "toughness_ft_lbs": 4
      },
      {
        "hardness": 64.5,
        "is_default": false,
        "toughness_ft_lbs": 5.5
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
    "variants": [
      {
        "hardness": 60.0,
        "toughness": 9.0,
        "edge_retention": 4.5,
        "is_default": false
      },
      {
        "hardness": 61,
        "is_default": false,
        "toughness_ft_lbs": 22
      },
      {
        "hardness": 62.0,
        "toughness": 8.0,
        "edge_retention": 5.0,
        "is_default": true
      },
      {
        "hardness": 62,
        "is_default": false,
        "catra_tcc_mm": 530,
        "toughness_ft_lbs": 22.0
      },
      {
        "hardness": 63,
        "is_default": false,
        "catra_tcc_mm": 525
      },
      {
        "hardness": 64.0,
        "toughness": 6.5,
        "edge_retention": 5.5,
        "is_default": false
      },
      {
        "hardness": 64.0,
        "is_default": false,
        "catra_tcc_mm": 490,
        "toughness_ft_lbs": 15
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
    "variants": [
      {
        "hardness": 59,
        "is_default": false,
        "toughness_ft_lbs": 17
      },
      {
        "hardness": 60,
        "is_default": false,
        "toughness_ft_lbs": 22
      },
      {
        "hardness": 61.0,
        "is_default": false,
        "catra_tcc_mm": 555.0
      },
      {
        "hardness": 62.0,
        "toughness": 6.5,
        "edge_retention": 6.0,
        "is_default": true
      },
      {
        "hardness": 62,
        "is_default": false,
        "toughness_ft_lbs": 18
      },
      {
        "hardness": 64,
        "is_default": false,
        "catra_tcc_mm": 540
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
    "variants": [
      {
        "hardness": 60.0,
        "toughness": 7.5,
        "edge_retention": 2.5,
        "is_default": true
      },
      {
        "hardness": 60,
        "is_default": false,
        "catra_tcc_mm": 290
      },
      {
        "hardness": 62,
        "is_default": false,
        "catra_tcc_mm": 285
      },
      {
        "hardness": 65,
        "is_default": false,
        "toughness_ft_lbs": 5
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
        "hardness": 60.0,
        "is_default": false,
        "catra_tcc_mm": 480,
        "toughness_ft_lbs": 4
      },
      {
        "hardness": 60.5,
        "is_default": false,
        "toughness_ft_lbs": 7
      },
      {
        "hardness": 61,
        "is_default": false,
        "catra_tcc_mm": 490
      },
      {
        "hardness": 62.0,
        "toughness": 2.5,
        "edge_retention": 5.5,
        "is_default": false
      },
      {
        "hardness": 62.0,
        "is_default": false,
        "catra_tcc_mm": 490,
        "toughness_ft_lbs": 7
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
    "variants": [
      {
        "hardness": 58,
        "is_default": false,
        "toughness_ft_lbs": 12
      },
      {
        "hardness": 58.5,
        "is_default": false,
        "toughness_ft_lbs": 10.5
      },
      {
        "hardness": 59,
        "is_default": false,
        "toughness_ft_lbs": 8
      },
      {
        "hardness": 60,
        "is_default": false,
        "catra_tcc_mm": 555
      },
      {
        "hardness": 61.0,
        "toughness": 4.0,
        "edge_retention": 5.5,
        "is_default": true
      },
      {
        "hardness": 62,
        "is_default": false,
        "catra_tcc_mm": 560
      },
      {
        "hardness": 62.5,
        "is_default": false,
        "catra_tcc_mm": 580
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
    "variants": [
      {
        "hardness": 62.0,
        "toughness": 5.5,
        "edge_retention": 7.5,
        "is_default": true
      },
      {
        "hardness": 62.2,
        "is_default": false,
        "toughness_ft_lbs": 9.5
      },
      {
        "hardness": 64,
        "is_default": false,
        "catra_tcc_mm": 730
      },
      {
        "hardness": 66.4,
        "is_default": false,
        "toughness_ft_lbs": 7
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
    "variants": [
      {
        "hardness": 58.0,
        "toughness": 8.0,
        "edge_retention": 1.5,
        "is_default": true
      },
      {
        "hardness": 58,
        "is_default": false,
        "toughness_ft_lbs": 45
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
    "variants": [
      {
        "hardness": 57,
        "is_default": false,
        "catra_tcc_mm": 415
      },
      {
        "hardness": 58,
        "is_default": false,
        "toughness_ft_lbs": 33
      },
      {
        "hardness": 58.5,
        "is_default": false,
        "toughness_ft_lbs": 32
      },
      {
        "hardness": 59.0,
        "toughness": 8.5,
        "edge_retention": 3.0,
        "is_default": true
      },
      {
        "hardness": 59.0,
        "is_default": false,
        "catra_tcc_mm": 380,
        "toughness_ft_lbs": 27
      },
      {
        "hardness": 60,
        "is_default": false,
        "catra_tcc_mm": 385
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
    "variants": [
      {
        "hardness": 62.0,
        "toughness": 5.0,
        "edge_retention": 4.0,
        "is_default": true
      },
      {
        "hardness": 64,
        "is_default": false,
        "toughness_ft_lbs": 7
      },
      {
        "hardness": 64.5,
        "is_default": false,
        "toughness_ft_lbs": 4
      },
      {
        "hardness": 65.0,
        "is_default": false,
        "catra_tcc_mm": 490,
        "toughness_ft_lbs": 5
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
    "variants": [
      {
        "hardness": 59,
        "is_default": false,
        "catra_tcc_mm": 620
      },
      {
        "hardness": 61.0,
        "toughness": 3.5,
        "edge_retention": 6.5,
        "is_default": true
      },
      {
        "hardness": 61.5,
        "is_default": false,
        "catra_tcc_mm": 620
      },
      {
        "hardness": 62,
        "is_default": false,
        "catra_tcc_mm": 620,
        "toughness_ft_lbs": 5.5
      },
      {
        "hardness": 63.0,
        "is_default": false,
        "toughness_ft_lbs": 3.5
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
    "variants": [
      {
        "hardness": 61.5,
        "is_default": false,
        "toughness_ft_lbs": 4.5
      },
      {
        "hardness": 62.0,
        "is_default": false,
        "catra_tcc_mm": 806.5,
        "toughness_ft_lbs": 6.0
      },
      {
        "hardness": 63.0,
        "toughness": 2.5,
        "edge_retention": 9.0,
        "is_default": true
      },
      {
        "hardness": 64,
        "is_default": false,
        "catra_tcc_mm": 700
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
    "variants": [
      {
        "hardness": 59,
        "is_default": false,
        "toughness_ft_lbs": 20
      },
      {
        "hardness": 60.0,
        "toughness": 8.5,
        "edge_retention": 4.5,
        "is_default": false
      },
      {
        "hardness": 60,
        "is_default": false,
        "toughness_ft_lbs": 18
      },
      {
        "hardness": 60.5,
        "is_default": false,
        "toughness_ft_lbs": 20
      },
      {
        "hardness": 62,
        "is_default": false,
        "catra_tcc_mm": 555
      },
      {
        "hardness": 62.5,
        "toughness": 7.0,
        "edge_retention": 5.0,
        "is_default": true
      },
      {
        "hardness": 63,
        "is_default": false,
        "catra_tcc_mm": 575
      },
      {
        "hardness": 64.0,
        "toughness": 5.5,
        "edge_retention": 5.5,
        "is_default": false
      },
      {
        "hardness": 64,
        "is_default": false,
        "toughness_ft_lbs": 17
      },
      {
        "hardness": 65,
        "is_default": false,
        "catra_tcc_mm": 555
      },
      {
        "hardness": 66.5,
        "is_default": false,
        "toughness_ft_lbs": 15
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
    "variants": [
      {
        "hardness": 61.0,
        "is_default": false,
        "toughness_ft_lbs": 12.65
      },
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
    "variants": [
      {
        "hardness": 68.0,
        "toughness": 2.0,
        "edge_retention": 11.0,
        "is_default": true
      },
      {
        "hardness": 68,
        "is_default": false,
        "catra_tcc_mm": 1005.0,
        "toughness_ft_lbs": 4.5
      },
      {
        "hardness": 69,
        "is_default": false,
        "toughness_ft_lbs": 2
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
    "variants": [
      {
        "hardness": 59.0,
        "toughness": 3.5,
        "edge_retention": 4.5,
        "is_default": true
      },
      {
        "hardness": 63,
        "is_default": false,
        "toughness_ft_lbs": 5
      },
      {
        "hardness": 63.5,
        "is_default": false,
        "toughness_ft_lbs": 3.5
      },
      {
        "hardness": 64,
        "is_default": false,
        "toughness_ft_lbs": 5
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
    "variants": [
      {
        "hardness": 59,
        "is_default": false,
        "catra_tcc_mm": 410
      },
      {
        "hardness": 60.0,
        "toughness": 7.5,
        "edge_retention": 3.0,
        "is_default": true
      },
      {
        "hardness": 60,
        "is_default": false,
        "catra_tcc_mm": 360
      },
      {
        "hardness": 61,
        "is_default": false,
        "catra_tcc_mm": 355,
        "toughness_ft_lbs": 21.5
      },
      {
        "hardness": 61.5,
        "is_default": false,
        "toughness_ft_lbs": 20
      },
      {
        "hardness": 62.5,
        "is_default": false,
        "toughness_ft_lbs": 8.5
      },
      {
        "hardness": 63,
        "is_default": false,
        "toughness_ft_lbs": 22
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
    "variants": [
      {
        "hardness": 58.5,
        "is_default": false,
        "toughness_ft_lbs": 15
      },
      {
        "hardness": 60.0,
        "toughness": 4.5,
        "edge_retention": 2.0,
        "is_default": true
      },
      {
        "hardness": 61,
        "is_default": false,
        "catra_tcc_mm": 270
      },
      {
        "hardness": 62,
        "is_default": false,
        "catra_tcc_mm": 275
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
    "variants": [
      {
        "hardness": 67.0,
        "toughness": 1.0,
        "edge_retention": 12.0,
        "is_default": true
      },
      {
        "hardness": 67.0,
        "is_default": false,
        "toughness_ft_lbs": 3.0
      },
      {
        "hardness": 67.5,
        "is_default": false,
        "toughness_ft_lbs": 2.5
      },
      {
        "hardness": 68,
        "is_default": false,
        "toughness_ft_lbs": 2
      },
      {
        "hardness": 70,
        "is_default": false,
        "catra_tcc_mm": 1150
      },
      {
        "hardness": 71,
        "is_default": false,
        "catra_tcc_mm": 1010
      },
      {
        "hardness": 72,
        "is_default": false,
        "catra_tcc_mm": 1150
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
    "variants": [
      {
        "hardness": 64.0,
        "toughness": 4.5,
        "edge_retention": 6.0,
        "is_default": true
      },
      {
        "hardness": 65,
        "is_default": false,
        "catra_tcc_mm": 580
      },
      {
        "hardness": 66,
        "is_default": false,
        "toughness_ft_lbs": 6
      },
      {
        "hardness": 66.5,
        "is_default": false,
        "toughness_ft_lbs": 12.0
      },
      {
        "hardness": 67,
        "is_default": false,
        "toughness_ft_lbs": 4
      },
      {
        "hardness": 68,
        "is_default": false,
        "catra_tcc_mm": 600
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
    "variants": [
      {
        "hardness": 61,
        "is_default": false,
        "catra_tcc_mm": 770
      },
      {
        "hardness": 62.0,
        "toughness": 3.0,
        "edge_retention": 8.0,
        "is_default": true
      },
      {
        "hardness": 62,
        "is_default": false,
        "catra_tcc_mm": 775
      },
      {
        "hardness": 63.0,
        "is_default": false,
        "catra_tcc_mm": 740,
        "toughness_ft_lbs": 5
      },
      {
        "hardness": 63.5,
        "is_default": false,
        "toughness_ft_lbs": 3.5
      },
      {
        "hardness": 64.0,
        "is_default": false,
        "toughness_ft_lbs": 5.0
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
    "variants": [
      {
        "hardness": 60,
        "is_default": false,
        "catra_tcc_mm": 840
      },
      {
        "hardness": 61,
        "is_default": false,
        "catra_tcc_mm": 830
      },
      {
        "hardness": 63,
        "is_default": false,
        "catra_tcc_mm": 800,
        "toughness_ft_lbs": 5.5
      },
      {
        "hardness": 63.5,
        "is_default": false,
        "toughness_ft_lbs": 3
      },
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
    "variants": [
      {
        "hardness": 59.6,
        "is_default": false,
        "toughness_ft_lbs": 6.75
      },
      {
        "hardness": 60.0,
        "toughness": 4.0,
        "edge_retention": 6.0,
        "is_default": true
      },
      {
        "hardness": 60.0,
        "is_default": false,
        "catra_tcc_mm": 565,
        "toughness_ft_lbs": 8
      },
      {
        "hardness": 61,
        "is_default": false,
        "catra_tcc_mm": 585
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
    "variants": [
      {
        "hardness": 60.0,
        "toughness": 5.0,
        "edge_retention": 5.0,
        "is_default": true
      },
      {
        "hardness": 61.0,
        "is_default": false,
        "catra_tcc_mm": 510,
        "toughness_ft_lbs": 9
      },
      {
        "hardness": 62,
        "is_default": false,
        "catra_tcc_mm": 500,
        "toughness_ft_lbs": 8.0
      },
      {
        "hardness": 62.5,
        "is_default": false,
        "toughness_ft_lbs": 6
      },
      {
        "hardness": 63,
        "is_default": false,
        "catra_tcc_mm": 510
      },
      {
        "hardness": 64,
        "is_default": false,
        "toughness_ft_lbs": 9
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
    "variants": [
      {
        "hardness": 60.3,
        "is_default": false,
        "toughness_ft_lbs": 4.95
      },
      {
        "hardness": 61.0,
        "toughness": 4.0,
        "edge_retention": 5.5,
        "is_default": true
      },
      {
        "hardness": 61.0,
        "is_default": false,
        "toughness_ft_lbs": 6.75
      },
      {
        "hardness": 62.0,
        "is_default": false,
        "toughness_ft_lbs": 6.5
      },
      {
        "hardness": 62.5,
        "is_default": false,
        "catra_tcc_mm": 575
      },
      {
        "hardness": 63,
        "is_default": false,
        "catra_tcc_mm": 555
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
    "variants": [
      {
        "hardness": 57,
        "is_default": false,
        "toughness_ft_lbs": 7
      },
      {
        "hardness": 58,
        "is_default": false,
        "toughness_ft_lbs": 8
      },
      {
        "hardness": 60.0,
        "toughness": 3.5,
        "edge_retention": 7.0,
        "is_default": true
      },
      {
        "hardness": 61.0,
        "is_default": false,
        "catra_tcc_mm": 642.5
      },
      {
        "hardness": 62,
        "is_default": false,
        "catra_tcc_mm": 660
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
    "variants": [
      {
        "hardness": 59,
        "is_default": false,
        "catra_tcc_mm": 780
      },
      {
        "hardness": 60,
        "is_default": false,
        "catra_tcc_mm": 760
      },
      {
        "hardness": 60.5,
        "is_default": false,
        "toughness_ft_lbs": 6.25
      },
      {
        "hardness": 61.0,
        "toughness": 3.5,
        "edge_retention": 9.0,
        "is_default": true
      },
      {
        "hardness": 61.0,
        "is_default": false,
        "catra_tcc_mm": 780,
        "toughness_ft_lbs": 6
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
    "variants": [
      {
        "hardness": 61.0,
        "toughness": 5.5,
        "edge_retention": 2.0,
        "is_default": true
      },
      {
        "hardness": 63,
        "is_default": false,
        "catra_tcc_mm": 400
      },
      {
        "hardness": 64.0,
        "is_default": false,
        "catra_tcc_mm": 305,
        "toughness_ft_lbs": 13
      },
      {
        "hardness": 65,
        "is_default": false,
        "catra_tcc_mm": 315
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
    "variants": [
      {
        "hardness": 62.0,
        "toughness": 7.0,
        "edge_retention": 5.0,
        "is_default": true
      },
      {
        "hardness": 65.0,
        "is_default": false,
        "toughness_ft_lbs": 14.0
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
    "variants": [
      {
        "hardness": 58,
        "is_default": false,
        "catra_tcc_mm": 670
      },
      {
        "hardness": 59,
        "is_default": false,
        "toughness_ft_lbs": 15
      },
      {
        "hardness": 60.0,
        "is_default": false,
        "catra_tcc_mm": 675,
        "toughness_ft_lbs": 13
      },
      {
        "hardness": 60.8,
        "is_default": false,
        "toughness_ft_lbs": 11.8
      },
      {
        "hardness": 61.5,
        "is_default": false,
        "toughness_ft_lbs": 10.5
      },
      {
        "hardness": 62.0,
        "toughness": 6.0,
        "edge_retention": 7.5,
        "is_default": true
      },
      {
        "hardness": 62,
        "is_default": false,
        "toughness_ft_lbs": 12
      },
      {
        "hardness": 63,
        "is_default": false,
        "catra_tcc_mm": 640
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
    "variants": [
      {
        "hardness": 60.0,
        "toughness": 5.0,
        "edge_retention": 5.5,
        "is_default": true
      },
      {
        "hardness": 60.0,
        "is_default": false,
        "toughness_ft_lbs": 11.5
      },
      {
        "hardness": 60.5,
        "is_default": false,
        "toughness_ft_lbs": 10
      },
      {
        "hardness": 61.0,
        "is_default": false,
        "catra_tcc_mm": 545.0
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
    "variants": [
      {
        "hardness": 60.0,
        "toughness": 4.0,
        "edge_retention": 4.5,
        "is_default": true
      },
      {
        "hardness": 60.1,
        "is_default": false,
        "toughness_ft_lbs": 5.5
      },
      {
        "hardness": 62.0,
        "is_default": false,
        "catra_tcc_mm": 457.5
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
    "variants": [
      {
        "hardness": 60.5,
        "is_default": false,
        "toughness_ft_lbs": 13
      },
      {
        "hardness": 61.0,
        "toughness": 5.0,
        "edge_retention": 5.5,
        "is_default": true
      },
      {
        "hardness": 61.0,
        "is_default": false,
        "catra_tcc_mm": 555,
        "toughness_ft_lbs": 10
      },
      {
        "hardness": 63,
        "is_default": false,
        "catra_tcc_mm": 570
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
    "variants": [
      {
        "hardness": 67.0,
        "toughness": 3.5,
        "edge_retention": 10.0,
        "is_default": true
      },
      {
        "hardness": 68.0,
        "is_default": false,
        "catra_tcc_mm": 950,
        "toughness_ft_lbs": 3
      },
      {
        "hardness": 69.0,
        "is_default": false,
        "catra_tcc_mm": 950,
        "toughness_ft_lbs": 3
      },
      {
        "hardness": 70,
        "is_default": false,
        "catra_tcc_mm": 905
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
    "variants": [
      {
        "hardness": 59,
        "is_default": false,
        "toughness_ft_lbs": 46
      },
      {
        "hardness": 60.0,
        "toughness": 10.0,
        "edge_retention": 2.5,
        "is_default": true
      },
      {
        "hardness": 61,
        "is_default": false,
        "toughness_ft_lbs": 46
      },
      {
        "hardness": 62.0,
        "is_default": false,
        "toughness_ft_lbs": 46.0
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
    "variants": [
      {
        "hardness": 64.5,
        "is_default": false,
        "toughness_ft_lbs": 4
      },
      {
        "hardness": 65.0,
        "toughness": 2.0,
        "edge_retention": 8.0,
        "is_default": true
      },
      {
        "hardness": 65.0,
        "is_default": false,
        "catra_tcc_mm": 725,
        "toughness_ft_lbs": 4
      },
      {
        "hardness": 66,
        "is_default": false,
        "catra_tcc_mm": 720
      },
      {
        "hardness": 67,
        "is_default": false,
        "catra_tcc_mm": 685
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
