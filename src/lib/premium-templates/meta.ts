// Metadata for the 61 premium single-file website templates.
// The HTML files live untouched in public/premium-templates/<id>/index.html.
// This module is client-safe (no fs) so pickers and thumbnails can use it.

import { detectRequirementArchetype } from '../site-engine/ai-director'

export interface PremiumTemplateMeta {
  id: string
  name: string
  desc: string
  color: string
  emoji: string
  category: string
  extraPage: string
  pages: string[]
  keywords: string[]
  accentVars: string[]
  demoBrand: string
  brandAliases: string[]
  demoCity: string
  demoPhones: string[]
  demoEmails: string[]
  demoAddresses: string[]
}

export const PREMIUM_TEMPLATES: PremiumTemplateMeta[] = [
  {
    "id": "01-gems-jewellery",
    "name": "Ratnavali Jewels",
    "desc": "Gems, Jewelry & Astrology — premium editable website template",
    "color": "#d4af37",
    "emoji": "💎",
    "category": "Gems, Jewelry & Astrology",
    "extraPage": "collection",
    "pages": [
      "home",
      "about",
      "collection",
      "contact",
      "gallery"
    ],
    "keywords": [
      "gems",
      "jewelry",
      "jewellery",
      "jewels",
      "astrology",
      "gold",
      "diamond",
      "rings",
      "necklace",
      "bangles",
      "gemstone",
      "kundan",
      "polki"
    ],
    "accentVars": [
      "--gold"
    ],
    "demoBrand": "Ratnavali Jewels",
    "brandAliases": [
      "Ratnavali Jewels",
      "Ratnavali",
      "Jewels"
    ],
    "demoCity": "Jaipur",
    "demoPhones": [
      "+919829045678",
      "919829045678",
      "9829045678",
      "+91 98290 45678",
      "98290 45678"
    ],
    "demoEmails": [
      "info@ratnavalijewels.in"
    ],
    "demoAddresses": [
      "42, Johari Bazaar, Jaipur 302003",
      "21, Malviya Nagar, Jaipur 302017",
      "8, Vaishali Nagar, Jaipur 302021"
    ]
  },
  {
    "id": "02-restaurant",
    "name": "Spice Saga",
    "desc": "Food & Beverages — premium editable website template",
    "color": "#b5542b",
    "emoji": "🍽️",
    "category": "Food & Beverages",
    "extraPage": "menu",
    "pages": [
      "home",
      "about",
      "contact",
      "gallery",
      "menu"
    ],
    "keywords": [
      "restaurant",
      "food",
      "cafe",
      "dining",
      "menu",
      "cuisine",
      "catering",
      "bakery",
      "sweets",
      "beverages",
      "biryani",
      "kitchen"
    ],
    "accentVars": [
      "--terracotta"
    ],
    "demoBrand": "Spice Saga",
    "brandAliases": [
      "Spice Saga",
      "Spice",
      "Saga"
    ],
    "demoCity": "Mumbai",
    "demoPhones": [
      "+919820061122",
      "919820061122",
      "9820061122",
      "+91 98200 61122",
      "98200 61122"
    ],
    "demoEmails": [
      "reserve@spicesaga.in"
    ],
    "demoAddresses": [
      "Shop 12, Linking Road, Bandra West, Mumbai 400050"
    ]
  },
  {
    "id": "03-it-solutions",
    "name": "NexaTech",
    "desc": "Computer & IT Solutions — premium editable website template",
    "color": "#22d3ee",
    "emoji": "💻",
    "category": "Computer & IT Solutions",
    "extraPage": "services",
    "pages": [
      "home",
      "about",
      "contact",
      "gallery",
      "services"
    ],
    "keywords": [
      "it",
      "software",
      "computer",
      "web",
      "app",
      "apps",
      "digital",
      "technology",
      "saas",
      "cloud",
      "cybersecurity",
      "ai",
      "solutions"
    ],
    "accentVars": [
      "--primary"
    ],
    "demoBrand": "NexaTech",
    "brandAliases": [
      "NexaTech"
    ],
    "demoCity": "Bengaluru",
    "demoPhones": [
      "+919886034455",
      "919886034455",
      "9886034455",
      "+91 98860 34455",
      "98860 34455"
    ],
    "demoEmails": [
      "hello@nexatech.io"
    ],
    "demoAddresses": [
      "91, 27th Main, HSR Layout, Bengaluru 560102",
      "91, 27th Main , HSR Layout, Bengaluru 560102, Karnataka"
    ]
  },
  {
    "id": "04-cosmetics",
    "name": "Glowlé Beauty",
    "desc": "Cosmetics & Personal Care — premium editable website template",
    "color": "#d6336c",
    "emoji": "💄",
    "category": "Cosmetics & Personal Care",
    "extraPage": "products",
    "pages": [
      "home",
      "about",
      "contact",
      "gallery",
      "products"
    ],
    "keywords": [
      "cosmetics",
      "cosmetic",
      "beauty",
      "skincare",
      "makeup",
      "salon",
      "personal care",
      "perfume",
      "grooming",
      "glow",
      "personal",
      "care"
    ],
    "accentVars": [
      "--rose"
    ],
    "demoBrand": "Glowlé Beauty",
    "brandAliases": [
      "Glowlé Beauty",
      "Glowlé"
    ],
    "demoCity": "Delhi",
    "demoPhones": [
      "+919811022334",
      "919811022334",
      "9811022334",
      "+91 98110 22334",
      "98110 22334"
    ],
    "demoEmails": [
      "care@glowle.in"
    ],
    "demoAddresses": [
      "14, Shahpur Jat, New Delhi 110049"
    ]
  },
  {
    "id": "05-construction",
    "name": "BuildCore",
    "desc": "Building & Construction — premium editable website template",
    "color": "#f97316",
    "emoji": "🏗️",
    "category": "Building & Construction",
    "extraPage": "projects",
    "pages": [
      "home",
      "about",
      "contact",
      "gallery",
      "projects"
    ],
    "keywords": [
      "construction",
      "building",
      "builder",
      "real estate",
      "property",
      "infrastructure",
      "contractor",
      "epc",
      "civil"
    ],
    "accentVars": [
      "--primary"
    ],
    "demoBrand": "BuildCore",
    "brandAliases": [
      "BuildCore"
    ],
    "demoCity": "Hyderabad",
    "demoPhones": [
      "+91 99590 87654",
      "919959087654",
      "+919959087654",
      "9959087654",
      "99590 87654"
    ],
    "demoEmails": [
      "projects@buildcore.in"
    ],
    "demoAddresses": [
      "Plot 8, Hitech City Road, Madhapur, Hyderabad 500081"
    ]
  },
  {
    "id": "06-diagnostics",
    "name": "MediTrust Diagnostics",
    "desc": "Hospital & Diagnostics — premium editable website template",
    "color": "#06b6d4",
    "emoji": "🩺",
    "category": "Hospital & Diagnostics",
    "extraPage": "tests",
    "pages": [
      "home",
      "about",
      "contact",
      "gallery",
      "tests"
    ],
    "keywords": [
      "diagnostics",
      "diagnostic",
      "pathology",
      "lab",
      "hospital",
      "test",
      "tests",
      "blood",
      "scan",
      "x-ray",
      "healthcare"
    ],
    "accentVars": [
      "--accent"
    ],
    "demoBrand": "MediTrust Diagnostics",
    "brandAliases": [
      "MediTrust Diagnostics",
      "MediTrust",
      "Diagnostics"
    ],
    "demoCity": "Pune",
    "demoPhones": [
      "+91 98500 11223",
      "919850011223",
      "+919850011223",
      "9850011223",
      "98500 11223"
    ],
    "demoEmails": [
      "reports@meditrustdiag.in"
    ],
    "demoAddresses": [
      "2nd Floor, Signature Square, Baner Road, Pune 411045"
    ]
  },
  {
    "id": "07-travel-tourism",
    "name": "Voyara Travels",
    "desc": "Travel, Tourism & Hotels — premium editable website template",
    "color": "#0284c7",
    "emoji": "✈️",
    "category": "Travel, Tourism & Hotels",
    "extraPage": "packages",
    "pages": [
      "home",
      "about",
      "contact",
      "gallery",
      "packages"
    ],
    "keywords": [
      "travel",
      "tourism",
      "tour",
      "holiday",
      "hotel",
      "resort",
      "booking",
      "flight",
      "visa",
      "trip",
      "packages",
      "destinations",
      "hotels"
    ],
    "accentVars": [
      "--ocean"
    ],
    "demoBrand": "Voyara Travels",
    "brandAliases": [
      "Voyara Travels",
      "Voyara"
    ],
    "demoCity": "Goa",
    "demoPhones": [
      "+919011088776",
      "919011088776",
      "9011088776",
      "+91 90110 88776",
      "90110 88776"
    ],
    "demoEmails": [
      "hello@voyara.in"
    ],
    "demoAddresses": [
      "Holiday Lane, Calangute, Goa 403516",
      "Holiday Lane, Calangute,"
    ]
  },
  {
    "id": "08-education",
    "name": "Elevate Academy",
    "desc": "Education & Training — premium editable website template",
    "color": "#4f46e5",
    "emoji": "🎓",
    "category": "Education & Training",
    "extraPage": "courses",
    "pages": [
      "home",
      "about",
      "contact",
      "courses",
      "gallery"
    ],
    "keywords": [
      "education",
      "school",
      "coaching",
      "academy",
      "college",
      "course",
      "courses",
      "training",
      "tuition",
      "institute",
      "classes",
      "exam"
    ],
    "accentVars": [
      "--indigo"
    ],
    "demoBrand": "Elevate Academy",
    "brandAliases": [
      "Elevate Academy",
      "Elevate"
    ],
    "demoCity": "Kota",
    "demoPhones": [
      "+91 94140 55667",
      "919414055667",
      "+919414055667",
      "9414055667",
      "94140 55667"
    ],
    "demoEmails": [
      "admissions@elevateacademy.in"
    ],
    "demoAddresses": [
      "Vibrant Mall Road, Near Rajiv Gandhi Nagar, Kota 324005 (Rajasthan)",
      "Vibrant Mall Road, Near Rajiv Gandhi Nagar, Kota 324005"
    ]
  },
  {
    "id": "09-agriculture",
    "name": "GreenHarvest",
    "desc": "Agriculture & Farming — premium editable website template",
    "color": "#22a559",
    "emoji": "🌾",
    "category": "Agriculture & Farming",
    "extraPage": "products",
    "pages": [
      "home",
      "about",
      "contact",
      "gallery",
      "products"
    ],
    "keywords": [
      "agriculture",
      "farming",
      "seeds",
      "fertilizer",
      "fertilizers",
      "pesticide",
      "crop",
      "farmer",
      "agro",
      "nursery",
      "plants"
    ],
    "accentVars": [
      "--green-leaf"
    ],
    "demoBrand": "GreenHarvest Agro",
    "brandAliases": [
      "GreenHarvest Agro",
      "GreenHarvest",
      "Agro"
    ],
    "demoCity": "Nashik",
    "demoPhones": [
      "+918007422005",
      "918007422005",
      "8007422005",
      "+91 80074 22005",
      "80074 22005"
    ],
    "demoEmails": [
      "care@greenharvest.in"
    ],
    "demoAddresses": [
      "Plot 14, Mumbai Agra Road, Nashik 422007"
    ]
  },
  {
    "id": "10-automobile",
    "name": "Velocity Motors",
    "desc": "Automobile, Parts & Spares — premium editable website template",
    "color": "#e11d48",
    "emoji": "🚗",
    "category": "Automobile, Parts & Spares",
    "extraPage": "showroom",
    "pages": [
      "home",
      "about",
      "contact",
      "gallery",
      "showroom"
    ],
    "keywords": [
      "automobile",
      "automobiles",
      "car",
      "cars",
      "vehicle",
      "vehicles",
      "showroom",
      "spares",
      "parts",
      "motor",
      "automotive"
    ],
    "accentVars": [
      "--red"
    ],
    "demoBrand": "Velocity Motors",
    "brandAliases": [
      "Velocity Motors",
      "Velocity"
    ],
    "demoCity": "Gurugram",
    "demoPhones": [
      "+919811033445",
      "919811033445",
      "9811033445",
      "+91 98110 33445",
      "98110 33445",
      "+919811033446",
      "919811033446",
      "9811033446",
      "+91 98110 33446",
      "98110 33446"
    ],
    "demoEmails": [
      "sales@velocitymotors.in"
    ],
    "demoAddresses": [
      "Plot 22, Golf Course Road, Sector 43, Gurugram 122002"
    ]
  },
  {
    "id": "11-pharma",
    "name": "Medilife Pharma",
    "desc": "Drugs & Pharmaceuticals — premium editable website template",
    "color": "#0d9488",
    "emoji": "💊",
    "category": "Drugs & Pharmaceuticals",
    "extraPage": "products",
    "pages": [
      "home",
      "about",
      "contact",
      "gallery",
      "products"
    ],
    "keywords": [
      "pharma",
      "pharmaceutical",
      "pharmaceuticals",
      "medicine",
      "medicines",
      "drugs",
      "tablets",
      "capsules",
      "syrups",
      "nutraceutical"
    ],
    "accentVars": [
      "--accent"
    ],
    "demoBrand": "Medilife Pharma",
    "brandAliases": [
      "Medilife Pharma",
      "Medilife"
    ],
    "demoCity": "Ahmedabad",
    "demoPhones": [
      "919876543210",
      "+919876543210",
      "9876543210",
      "+91 98765 43210",
      "98765 43210"
    ],
    "demoEmails": [
      "info@medilifepharma.in"
    ],
    "demoAddresses": [
      "Plot 21, Ahmedabad Industrial Area, Ahmedabad"
    ]
  },
  {
    "id": "12-machinery",
    "name": "Axiom Machinery",
    "desc": "Industrial Plants & Machinery — premium editable website template",
    "color": "#f59e0b",
    "emoji": "⚙️",
    "category": "Industrial Plants & Machinery",
    "extraPage": "products",
    "pages": [
      "home",
      "about",
      "contact",
      "gallery",
      "products"
    ],
    "keywords": [
      "machinery",
      "machine",
      "machines",
      "industrial plant",
      "equipment",
      "manufacturing",
      "plant machinery",
      "industrial",
      "plants"
    ],
    "accentVars": [
      "--accent"
    ],
    "demoBrand": "Axiom Machinery",
    "brandAliases": [
      "Axiom Machinery",
      "Axiom",
      "Machinery"
    ],
    "demoCity": "Coimbatore",
    "demoPhones": [
      "919876543210",
      "+919876543210",
      "9876543210",
      "+91 98765 43210",
      "98765 43210"
    ],
    "demoEmails": [
      "info@axiommachinery.in"
    ],
    "demoAddresses": [
      "Plot 21, Coimbatore Industrial Area, Coimbatore"
    ]
  },
  {
    "id": "13-industrial-supplies",
    "name": "Suprime Industrial",
    "desc": "Industrial Supplies — premium editable website template",
    "color": "#1d4ed8",
    "emoji": "📦",
    "category": "Industrial Supplies",
    "extraPage": "products",
    "pages": [
      "home",
      "about",
      "contact",
      "gallery",
      "products"
    ],
    "keywords": [
      "industrial supplies",
      "industrial",
      "supplies",
      "safety",
      "hardware",
      "bearings",
      "abrasives"
    ],
    "accentVars": [
      "--accent"
    ],
    "demoBrand": "Suprime Industrial Supplies",
    "brandAliases": [
      "Suprime Industrial Supplies",
      "Suprime Industrial",
      "Suprime",
      "Industrial"
    ],
    "demoCity": "Ludhiana",
    "demoPhones": [
      "919876543210",
      "+919876543210",
      "9876543210",
      "+91 98765 43210",
      "98765 43210"
    ],
    "demoEmails": [
      "info@suprimeindustrialsupplie.in"
    ],
    "demoAddresses": [
      "Plot 21, Ludhiana Industrial Area, Ludhiana"
    ]
  },
  {
    "id": "14-apparel",
    "name": "Vastraa Apparel",
    "desc": "Apparel & Garments — premium editable website template",
    "color": "#4338ca",
    "emoji": "👕",
    "category": "Apparel & Garments",
    "extraPage": "products",
    "pages": [
      "home",
      "about",
      "contact",
      "gallery",
      "products"
    ],
    "keywords": [
      "apparel",
      "garments",
      "clothing",
      "clothes",
      "fashion",
      "uniform",
      "boutique",
      "readymade"
    ],
    "accentVars": [
      "--accent"
    ],
    "demoBrand": "Vastraa Apparel",
    "brandAliases": [
      "Vastraa Apparel",
      "Vastraa",
      "Apparel"
    ],
    "demoCity": "Tirupur",
    "demoPhones": [
      "919876543210",
      "+919876543210",
      "9876543210",
      "+91 98765 43210",
      "98765 43210"
    ],
    "demoEmails": [
      "info@vastraaapparel.in"
    ],
    "demoAddresses": [
      "Plot 21, Tirupur Industrial Area, Tirupur"
    ]
  },
  {
    "id": "15-electronics",
    "name": "VoltEdge",
    "desc": "Electronics & Electrical — premium editable website template",
    "color": "#2dd4bf",
    "emoji": "🔌",
    "category": "Electronics & Electrical",
    "extraPage": "products",
    "pages": [
      "home",
      "about",
      "contact",
      "gallery",
      "products"
    ],
    "keywords": [
      "electronics",
      "electrical",
      "appliances",
      "gadgets",
      "mobile",
      "consumer electronics",
      "led",
      "power"
    ],
    "accentVars": [
      "--accent"
    ],
    "demoBrand": "VoltEdge Electronics",
    "brandAliases": [
      "VoltEdge Electronics",
      "VoltEdge",
      "Electronics"
    ],
    "demoCity": "Noida",
    "demoPhones": [
      "919876543210",
      "+919876543210",
      "9876543210",
      "+91 98765 43210",
      "98765 43210"
    ],
    "demoEmails": [
      "info@voltedgeelectronics.in"
    ],
    "demoAddresses": [
      "Plot 21, Noida Industrial Area, Noida"
    ]
  },
  {
    "id": "16-packaging",
    "name": "PackWell",
    "desc": "Packaging Machines & Goods — premium editable website template",
    "color": "#c2410c",
    "emoji": "📦",
    "category": "Packaging Machines & Goods",
    "extraPage": "products",
    "pages": [
      "home",
      "about",
      "contact",
      "gallery",
      "products"
    ],
    "keywords": [
      "packaging",
      "packing",
      "boxes",
      "cartons",
      "packaging machines",
      "goods",
      "labels",
      "wrapping",
      "machines"
    ],
    "accentVars": [
      "--accent"
    ],
    "demoBrand": "PackWell Industries",
    "brandAliases": [
      "PackWell Industries",
      "PackWell"
    ],
    "demoCity": "Mumbai",
    "demoPhones": [
      "919876543210",
      "+919876543210",
      "9876543210",
      "+91 98765 43210",
      "98765 43210"
    ],
    "demoEmails": [
      "info@packwellindustries.in"
    ],
    "demoAddresses": [
      "Plot 21, Mumbai Industrial Area, Mumbai"
    ]
  },
  {
    "id": "17-chemicals",
    "name": "Vertex Chemicals",
    "desc": "Chemicals, Dyes & Solvents — premium editable website template",
    "color": "#047857",
    "emoji": "🧪",
    "category": "Chemicals, Dyes & Solvents",
    "extraPage": "products",
    "pages": [
      "home",
      "about",
      "contact",
      "gallery",
      "products"
    ],
    "keywords": [
      "chemicals",
      "chemical",
      "dyes",
      "solvents",
      "dye",
      "solvent",
      "industrial chemicals"
    ],
    "accentVars": [
      "--accent"
    ],
    "demoBrand": "Vertex Chemicals",
    "brandAliases": [
      "Vertex Chemicals",
      "Vertex",
      "Chemicals"
    ],
    "demoCity": "Vadodara",
    "demoPhones": [
      "919876543210",
      "+919876543210",
      "9876543210",
      "+91 98765 43210",
      "98765 43210"
    ],
    "demoEmails": [
      "info@vertexchemicals.in"
    ],
    "demoAddresses": [
      "Plot 21, Vadodara Industrial Area, Vadodara"
    ]
  },
  {
    "id": "18-mechanical-parts",
    "name": "PreciGear Engineers",
    "desc": "Mechanical Parts & Spares — premium editable website template",
    "color": "#dc2626",
    "emoji": "⚙️",
    "category": "Mechanical Parts & Spares",
    "extraPage": "products",
    "pages": [
      "home",
      "about",
      "contact",
      "gallery",
      "products"
    ],
    "keywords": [
      "mechanical",
      "parts",
      "spares",
      "gears",
      "bearings",
      "engineering components",
      "couplings"
    ],
    "accentVars": [
      "--accent"
    ],
    "demoBrand": "PreciGear Engineers",
    "brandAliases": [
      "PreciGear Engineers",
      "PreciGear",
      "Engineers"
    ],
    "demoCity": "Rajkot",
    "demoPhones": [
      "919876543210",
      "+919876543210",
      "9876543210",
      "+91 98765 43210",
      "98765 43210"
    ],
    "demoEmails": [
      "info@precigearengineers.in"
    ],
    "demoAddresses": [
      "Plot 21, Rajkot Industrial Area, Rajkot"
    ]
  },
  {
    "id": "19-lab-instruments",
    "name": "LabPro Instruments",
    "desc": "Lab Instruments & Supplies — premium editable website template",
    "color": "#2563eb",
    "emoji": "🔬",
    "category": "Lab Instruments & Supplies",
    "extraPage": "products",
    "pages": [
      "home",
      "about",
      "contact",
      "gallery",
      "products"
    ],
    "keywords": [
      "lab",
      "laboratory",
      "instruments",
      "scientific",
      "supplies",
      "microscope",
      "glassware",
      "lab instruments"
    ],
    "accentVars": [
      "--accent"
    ],
    "demoBrand": "LabPro Instruments",
    "brandAliases": [
      "LabPro Instruments",
      "LabPro",
      "Instruments"
    ],
    "demoCity": "Ambala Cantt",
    "demoPhones": [
      "919876543210",
      "+919876543210",
      "9876543210",
      "+91 98765 43210",
      "98765 43210"
    ],
    "demoEmails": [
      "info@labproinstruments.in"
    ],
    "demoAddresses": [
      "Plot 21, Ambala Cantt Industrial Area, Ambala Cantt"
    ]
  },
  {
    "id": "20-furniture",
    "name": "WoodCraft Furnishers",
    "desc": "Furniture & Supplies — premium editable website template",
    "color": "#92400e",
    "emoji": "🪑",
    "category": "Furniture & Supplies",
    "extraPage": "products",
    "pages": [
      "home",
      "about",
      "contact",
      "gallery",
      "products"
    ],
    "keywords": [
      "furniture",
      "furnishers",
      "sofa",
      "wood",
      "home furniture",
      "office furniture",
      "interiors",
      "furnishing",
      "supplies"
    ],
    "accentVars": [
      "--accent"
    ],
    "demoBrand": "WoodCraft Furnishers",
    "brandAliases": [
      "WoodCraft Furnishers",
      "WoodCraft",
      "Furnishers"
    ],
    "demoCity": "Bengaluru",
    "demoPhones": [
      "919876543210",
      "+919876543210",
      "9876543210",
      "+91 98765 43210",
      "98765 43210"
    ],
    "demoEmails": [
      "info@woodcraftfurnishers.in"
    ],
    "demoAddresses": [
      "Plot 21, Bengaluru Industrial Area, Bengaluru"
    ]
  },
  {
    "id": "21-kitchenware",
    "name": "KitchenKraft Home",
    "desc": "Kitchen Utensils & Appliances — premium editable website template",
    "color": "#b45309",
    "emoji": "🍳",
    "category": "Kitchen Utensils & Appliances",
    "extraPage": "products",
    "pages": [
      "home",
      "about",
      "contact",
      "gallery",
      "products"
    ],
    "keywords": [
      "kitchen",
      "kitchenware",
      "utensils",
      "cookware",
      "appliances",
      "kitchen utensils",
      "tableware",
      "dinnerware"
    ],
    "accentVars": [
      "--accent"
    ],
    "demoBrand": "KitchenKraft Home",
    "brandAliases": [
      "KitchenKraft Home",
      "KitchenKraft"
    ],
    "demoCity": "Jaipur",
    "demoPhones": [
      "919876543210",
      "+919876543210",
      "9876543210",
      "+91 98765 43210",
      "98765 43210"
    ],
    "demoEmails": [
      "info@kitchenkrafthome.in"
    ],
    "demoAddresses": [
      "Plot 21, Jaipur Industrial Area, Jaipur"
    ]
  },
  {
    "id": "22-textiles",
    "name": "SilkRoute Mills",
    "desc": "Textiles, Yarn & Fabrics — premium editable website template",
    "color": "#3730a3",
    "emoji": "🧵",
    "category": "Textiles, Yarn & Fabrics",
    "extraPage": "products",
    "pages": [
      "home",
      "about",
      "contact",
      "gallery",
      "products"
    ],
    "keywords": [
      "textiles",
      "yarn",
      "fabrics",
      "fabric",
      "mill",
      "mills",
      "cloth",
      "weaving",
      "fabrication"
    ],
    "accentVars": [
      "--accent"
    ],
    "demoBrand": "SilkRoute Mills",
    "brandAliases": [
      "SilkRoute Mills",
      "SilkRoute",
      "Mills"
    ],
    "demoCity": "Surat",
    "demoPhones": [
      "919876543210",
      "+919876543210",
      "9876543210",
      "+91 98765 43210",
      "98765 43210"
    ],
    "demoEmails": [
      "info@silkroutemills.in"
    ],
    "demoAddresses": [
      "Plot 21, Surat Industrial Area, Surat"
    ]
  },
  {
    "id": "23-books-stationery",
    "name": "PageTurner Books",
    "desc": "Books & Stationery — premium editable website template",
    "color": "#b91c1c",
    "emoji": "📚",
    "category": "Books & Stationery",
    "extraPage": "products",
    "pages": [
      "home",
      "about",
      "contact",
      "gallery",
      "products"
    ],
    "keywords": [
      "books",
      "stationery",
      "book",
      "notebooks",
      "notebook",
      "school supplies",
      "novels"
    ],
    "accentVars": [
      "--accent"
    ],
    "demoBrand": "PageTurner Books",
    "brandAliases": [
      "PageTurner Books",
      "PageTurner"
    ],
    "demoCity": "Delhi",
    "demoPhones": [
      "919876543210",
      "+919876543210",
      "9876543210",
      "+91 98765 43210",
      "98765 43210"
    ],
    "demoEmails": [
      "info@pageturnerbooks.in"
    ],
    "demoAddresses": [
      "Plot 21, Delhi Industrial Area, Delhi"
    ]
  },
  {
    "id": "24-home-textile",
    "name": "Softnest Home",
    "desc": "Home Textile & Furnishing — premium editable website template",
    "color": "#7c8450",
    "emoji": "🛏️",
    "category": "Home Textile & Furnishing",
    "extraPage": "products",
    "pages": [
      "home",
      "about",
      "contact",
      "gallery",
      "products"
    ],
    "keywords": [
      "home textile",
      "furnishing",
      "bedsheet",
      "bedsheets",
      "curtains",
      "linen",
      "soft furnishing",
      "cushion",
      "home furnishing",
      "home",
      "textile"
    ],
    "accentVars": [
      "--accent"
    ],
    "demoBrand": "Softnest Home",
    "brandAliases": [
      "Softnest Home",
      "Softnest"
    ],
    "demoCity": "Panipat",
    "demoPhones": [
      "919876543210",
      "+919876543210",
      "9876543210",
      "+91 98765 43210",
      "98765 43210"
    ],
    "demoEmails": [
      "info@softnesthome.in"
    ],
    "demoAddresses": [
      "Plot 21, Panipat Industrial Area, Panipat"
    ]
  },
  {
    "id": "25-engineering-services",
    "name": "Vertex Engineering",
    "desc": "Engineering Services — premium editable website template",
    "color": "#1d4ed8",
    "emoji": "📐",
    "category": "Engineering Services",
    "extraPage": "products",
    "pages": [
      "home",
      "about",
      "contact",
      "gallery",
      "products"
    ],
    "keywords": [
      "engineering services",
      "engineering",
      "consultancy",
      "drafting",
      "project",
      "design services",
      "cad",
      "services"
    ],
    "accentVars": [
      "--accent"
    ],
    "demoBrand": "Vertex Engineering Services",
    "brandAliases": [
      "Vertex Engineering Services",
      "Vertex Engineering",
      "Vertex",
      "Engineering"
    ],
    "demoCity": "Pune",
    "demoPhones": [
      "919876543210",
      "+919876543210",
      "9876543210",
      "+91 98765 43210",
      "98765 43210"
    ],
    "demoEmails": [
      "info@vertexengineeringservice.in"
    ],
    "demoAddresses": [
      "Plot 21, Pune Industrial Area, Pune"
    ]
  },
  {
    "id": "26-fashion-accessories",
    "name": "Adorn Studio",
    "desc": "Fashion Accessories & Gear — premium editable website template",
    "color": "#a21caf",
    "emoji": "👓",
    "category": "Fashion Accessories & Gear",
    "extraPage": "products",
    "pages": [
      "home",
      "about",
      "contact",
      "gallery",
      "products"
    ],
    "keywords": [
      "fashion accessories",
      "accessories",
      "sunglasses",
      "eyewear",
      "watches",
      "belts",
      "gear",
      "jewellery accessories",
      "fashion"
    ],
    "accentVars": [
      "--accent"
    ],
    "demoBrand": "Adorn Studio",
    "brandAliases": [
      "Adorn Studio",
      "Adorn"
    ],
    "demoCity": "Mumbai",
    "demoPhones": [
      "919876543210",
      "+919876543210",
      "9876543210",
      "+91 98765 43210",
      "98765 43210"
    ],
    "demoEmails": [
      "info@adornstudio.in"
    ],
    "demoAddresses": [
      "Plot 21, Mumbai Industrial Area, Mumbai"
    ]
  },
  {
    "id": "27-ayurveda",
    "name": "AyurVeda Life",
    "desc": "Herbal & Ayurvedic Products — premium editable website template",
    "color": "#4d7c0f",
    "emoji": "🌿",
    "category": "Herbal & Ayurvedic Products",
    "extraPage": "products",
    "pages": [
      "home",
      "about",
      "contact",
      "gallery",
      "products"
    ],
    "keywords": [
      "ayurveda",
      "ayurvedic",
      "herbal",
      "wellness",
      "organic",
      "supplements",
      "natural",
      "panchakarma",
      "products"
    ],
    "accentVars": [
      "--accent"
    ],
    "demoBrand": "AyurVeda Life",
    "brandAliases": [
      "AyurVeda Life",
      "AyurVeda"
    ],
    "demoCity": "Haridwar",
    "demoPhones": [
      "919876543210",
      "+919876543210",
      "9876543210",
      "+91 98765 43210",
      "98765 43210"
    ],
    "demoEmails": [
      "info@ayurvedalife.in"
    ],
    "demoAddresses": [
      "Plot 21, Haridwar Industrial Area, Haridwar"
    ]
  },
  {
    "id": "28-security-systems",
    "name": "ShieldTech Security",
    "desc": "Security Systems & Services — premium editable website template",
    "color": "#22c55e",
    "emoji": "🛡️",
    "category": "Security Systems & Services",
    "extraPage": "products",
    "pages": [
      "home",
      "about",
      "contact",
      "gallery",
      "products"
    ],
    "keywords": [
      "security",
      "cctv",
      "surveillance",
      "alarm",
      "security systems",
      "guards",
      "access control",
      "systems",
      "services"
    ],
    "accentVars": [
      "--accent"
    ],
    "demoBrand": "ShieldTech Security",
    "brandAliases": [
      "ShieldTech Security",
      "ShieldTech",
      "Security"
    ],
    "demoCity": "Delhi",
    "demoPhones": [
      "919876543210",
      "+919876543210",
      "9876543210",
      "+91 98765 43210",
      "98765 43210"
    ],
    "demoEmails": [
      "info@shieldtechsecurity.in"
    ],
    "demoAddresses": [
      "Plot 21, Delhi Industrial Area, Delhi"
    ]
  },
  {
    "id": "29-sports-toys",
    "name": "PlayZone Sports",
    "desc": "Sports Goods, Toys & Games — premium editable website template",
    "color": "#ea580c",
    "emoji": "⚽",
    "category": "Sports Goods, Toys & Games",
    "extraPage": "products",
    "pages": [
      "home",
      "about",
      "contact",
      "gallery",
      "products"
    ],
    "keywords": [
      "sports",
      "toys",
      "games",
      "sporting goods",
      "play",
      "toys & games",
      "sports goods",
      "fitness equipment",
      "goods"
    ],
    "accentVars": [
      "--accent"
    ],
    "demoBrand": "PlayZone Sports",
    "brandAliases": [
      "PlayZone Sports",
      "PlayZone",
      "Sports"
    ],
    "demoCity": "Meerut",
    "demoPhones": [
      "919876543210",
      "+919876543210",
      "9876543210",
      "+91 98765 43210",
      "98765 43210"
    ],
    "demoEmails": [
      "info@playzonesports.in"
    ],
    "demoAddresses": [
      "Plot 21, Meerut Industrial Area, Meerut"
    ]
  },
  {
    "id": "30-telecom-equipment",
    "name": "TeleLink Systems",
    "desc": "Telecom Equipment & Goods — premium editable website template",
    "color": "#0369a1",
    "emoji": "📡",
    "category": "Telecom Equipment & Goods",
    "extraPage": "products",
    "pages": [
      "home",
      "about",
      "contact",
      "gallery",
      "products"
    ],
    "keywords": [
      "telecom",
      "equipment",
      "communication",
      "network",
      "router",
      "tower",
      "telecom equipment",
      "antenna",
      "goods"
    ],
    "accentVars": [
      "--accent"
    ],
    "demoBrand": "TeleLink Systems",
    "brandAliases": [
      "TeleLink Systems",
      "TeleLink"
    ],
    "demoCity": "Gurugram",
    "demoPhones": [
      "919876543210",
      "+919876543210",
      "9876543210",
      "+91 98765 43210",
      "98765 43210"
    ],
    "demoEmails": [
      "info@telelinksystems.in"
    ],
    "demoAddresses": [
      "Plot 21, Gurugram Industrial Area, Gurugram"
    ]
  },
  {
    "id": "31-paper-products",
    "name": "EcoPaper Mills",
    "desc": "Paper & Paper Products — premium editable website template",
    "color": "#65a30d",
    "emoji": "📄",
    "category": "Paper & Paper Products",
    "extraPage": "products",
    "pages": [
      "home",
      "about",
      "contact",
      "gallery",
      "products"
    ],
    "keywords": [
      "paper",
      "paper products",
      "tissue",
      "kraft",
      "paper mill",
      "paper cups",
      "stationery paper",
      "products"
    ],
    "accentVars": [
      "--accent"
    ],
    "demoBrand": "EcoPaper Mills",
    "brandAliases": [
      "EcoPaper Mills",
      "EcoPaper",
      "Mills"
    ],
    "demoCity": "Nagpur",
    "demoPhones": [
      "919876543210",
      "+919876543210",
      "9876543210",
      "+91 98765 43210",
      "98765 43210"
    ],
    "demoEmails": [
      "info@ecopapermills.in"
    ],
    "demoAddresses": [
      "Plot 21, Nagpur Industrial Area, Nagpur"
    ]
  },
  {
    "id": "32-bags-wallets",
    "name": "UrbanCarry Bags",
    "desc": "Bags, Belts & Wallets — premium editable website template",
    "color": "#8b4513",
    "emoji": "👜",
    "category": "Bags, Belts & Wallets",
    "extraPage": "products",
    "pages": [
      "home",
      "about",
      "contact",
      "gallery",
      "products"
    ],
    "keywords": [
      "bags",
      "wallets",
      "belts",
      "luggage",
      "handbags",
      "purses",
      "wallets & bags",
      "travel bags"
    ],
    "accentVars": [
      "--accent"
    ],
    "demoBrand": "UrbanCarry Bags",
    "brandAliases": [
      "UrbanCarry Bags",
      "UrbanCarry",
      "Bags"
    ],
    "demoCity": "Kolkata",
    "demoPhones": [
      "919876543210",
      "+919876543210",
      "9876543210",
      "+91 98765 43210",
      "98765 43210"
    ],
    "demoEmails": [
      "info@urbancarrybags.in"
    ],
    "demoAddresses": [
      "Plot 21, Kolkata Industrial Area, Kolkata"
    ]
  },
  {
    "id": "33-media-pr",
    "name": "PrimeWave Media",
    "desc": "Media, PR & Publishing — premium editable website template",
    "color": "#e11d48",
    "emoji": "📣",
    "category": "Media, PR & Publishing",
    "extraPage": "products",
    "pages": [
      "home",
      "about",
      "contact",
      "gallery",
      "products"
    ],
    "keywords": [
      "media",
      "pr",
      "publishing",
      "advertising",
      "marketing",
      "branding",
      "news",
      "magazine",
      "public relations"
    ],
    "accentVars": [
      "--accent"
    ],
    "demoBrand": "PrimeWave Media",
    "brandAliases": [
      "PrimeWave Media",
      "PrimeWave",
      "Media"
    ],
    "demoCity": "Mumbai",
    "demoPhones": [
      "919876543210",
      "+919876543210",
      "9876543210",
      "+91 98765 43210",
      "98765 43210"
    ],
    "demoEmails": [
      "info@primewavemedia.in"
    ],
    "demoAddresses": [
      "Plot 21, Mumbai Industrial Area, Mumbai"
    ]
  },
  {
    "id": "34-marble-stones",
    "name": "StoneCraft Marble",
    "desc": "Marble, Granite & Stones — premium editable website template",
    "color": "#a16207",
    "emoji": "🪨",
    "category": "Marble, Granite & Stones",
    "extraPage": "products",
    "pages": [
      "home",
      "about",
      "contact",
      "gallery",
      "products"
    ],
    "keywords": [
      "marble",
      "granite",
      "stones",
      "stone",
      "tiles",
      "flooring",
      "natural stone",
      "quartz"
    ],
    "accentVars": [
      "--accent"
    ],
    "demoBrand": "StoneCraft Marble",
    "brandAliases": [
      "StoneCraft Marble",
      "StoneCraft",
      "Marble"
    ],
    "demoCity": "Kishangarh",
    "demoPhones": [
      "919876543210",
      "+919876543210",
      "9876543210",
      "+91 98765 43210",
      "98765 43210"
    ],
    "demoEmails": [
      "info@stonecraftmarble.in"
    ],
    "demoAddresses": [
      "Plot 21, Kishangarh Industrial Area, Kishangarh"
    ]
  },
  {
    "id": "35-events-weddings",
    "name": "DreamScape Events",
    "desc": "Event Planner & Organizer — premium editable website template",
    "color": "#86198f",
    "emoji": "🎉",
    "category": "Event Planner & Organizer",
    "extraPage": "products",
    "pages": [
      "home",
      "about",
      "contact",
      "gallery",
      "products"
    ],
    "keywords": [
      "events",
      "weddings",
      "event planner",
      "wedding planner",
      "decor",
      "party",
      "celebration",
      "event organizer",
      "wedding",
      "event",
      "planner",
      "organizer"
    ],
    "accentVars": [
      "--accent"
    ],
    "demoBrand": "DreamScape Events",
    "brandAliases": [
      "DreamScape Events",
      "DreamScape"
    ],
    "demoCity": "Udaipur",
    "demoPhones": [
      "919876543210",
      "+919876543210",
      "9876543210",
      "+91 98765 43210",
      "98765 43210"
    ],
    "demoEmails": [
      "info@dreamscapeevents.in"
    ],
    "demoAddresses": [
      "Plot 21, Udaipur Industrial Area, Udaipur"
    ]
  },
  {
    "id": "36-telecom-services",
    "name": "ConnectIQ Services",
    "desc": "IT & Telecom Services — premium editable website template",
    "color": "#2563eb",
    "emoji": "🌐",
    "category": "IT & Telecom Services",
    "extraPage": "products",
    "pages": [
      "home",
      "about",
      "contact",
      "gallery",
      "products"
    ],
    "keywords": [
      "it services",
      "telecom services",
      "isp",
      "internet",
      "networking",
      "broadband",
      "managed services",
      "telecom",
      "services"
    ],
    "accentVars": [
      "--accent"
    ],
    "demoBrand": "ConnectIQ Services",
    "brandAliases": [
      "ConnectIQ Services",
      "ConnectIQ"
    ],
    "demoCity": "Noida",
    "demoPhones": [
      "919876543210",
      "+919876543210",
      "9876543210",
      "+91 98765 43210",
      "98765 43210"
    ],
    "demoEmails": [
      "info@connectiqservices.in"
    ],
    "demoAddresses": [
      "Plot 21, Noida Industrial Area, Noida"
    ]
  },
  {
    "id": "37-rentals",
    "name": "RentEase Solutions",
    "desc": "Product Rental & Leasing — premium editable website template",
    "color": "#0d9488",
    "emoji": "🔑",
    "category": "Product Rental & Leasing",
    "extraPage": "products",
    "pages": [
      "home",
      "about",
      "contact",
      "gallery",
      "products"
    ],
    "keywords": [
      "rental",
      "rentals",
      "leasing",
      "rent",
      "hire",
      "equipment rental",
      "product rental",
      "product"
    ],
    "accentVars": [
      "--accent"
    ],
    "demoBrand": "RentEase Solutions",
    "brandAliases": [
      "RentEase Solutions",
      "RentEase"
    ],
    "demoCity": "Chennai",
    "demoPhones": [
      "919876543210",
      "+919876543210",
      "9876543210",
      "+91 98765 43210",
      "98765 43210"
    ],
    "demoEmails": [
      "info@renteasesolutions.in"
    ],
    "demoAddresses": [
      "Plot 21, Chennai Industrial Area, Chennai"
    ]
  },
  {
    "id": "38-logistics",
    "name": "SwiftMove Logistics",
    "desc": "Transportation & Logistics — premium editable website template",
    "color": "#f97316",
    "emoji": "🚚",
    "category": "Transportation & Logistics",
    "extraPage": "products",
    "pages": [
      "home",
      "about",
      "contact",
      "gallery",
      "products"
    ],
    "keywords": [
      "logistics",
      "transport",
      "courier",
      "freight",
      "movers",
      "packers",
      "delivery",
      "warehouse",
      "transportation"
    ],
    "accentVars": [
      "--accent"
    ],
    "demoBrand": "SwiftMove Logistics",
    "brandAliases": [
      "SwiftMove Logistics",
      "SwiftMove",
      "Logistics"
    ],
    "demoCity": "Delhi",
    "demoPhones": [
      "919876543210",
      "+919876543210",
      "9876543210",
      "+91 98765 43210",
      "98765 43210"
    ],
    "demoEmails": [
      "info@swiftmovelogistics.in"
    ],
    "demoAddresses": [
      "Plot 21, Delhi Industrial Area, Delhi"
    ]
  },
  {
    "id": "39-business-audit",
    "name": "LedgerPro Consulting",
    "desc": "Business & Audit Services — premium editable website template",
    "color": "#1e3a8a",
    "emoji": "📊",
    "category": "Business & Audit Services",
    "extraPage": "products",
    "pages": [
      "home",
      "about",
      "contact",
      "gallery",
      "products"
    ],
    "keywords": [
      "business audit",
      "audit",
      "accounting",
      "tax",
      "gst",
      "bookkeeping",
      "consulting",
      "audit services",
      "business",
      "services"
    ],
    "accentVars": [
      "--accent"
    ],
    "demoBrand": "LedgerPro Consulting",
    "brandAliases": [
      "LedgerPro Consulting",
      "LedgerPro",
      "Consulting"
    ],
    "demoCity": "Mumbai",
    "demoPhones": [
      "919876543210",
      "+919876543210",
      "9876543210",
      "+91 98765 43210",
      "98765 43210"
    ],
    "demoEmails": [
      "info@ledgerproconsulting.in"
    ],
    "demoAddresses": [
      "Plot 21, Mumbai Industrial Area, Mumbai"
    ]
  },
  {
    "id": "40-financial-legal",
    "name": "TrustLegal Advisors",
    "desc": "Financial & Legal Services — premium editable website template",
    "color": "#7c2d12",
    "emoji": "⚖️",
    "category": "Financial & Legal Services",
    "extraPage": "products",
    "pages": [
      "home",
      "about",
      "contact",
      "gallery",
      "products"
    ],
    "keywords": [
      "financial",
      "legal",
      "lawyer",
      "advocate",
      "law",
      "finance",
      "insurance",
      "loan",
      "chartered accountant",
      "services"
    ],
    "accentVars": [
      "--accent"
    ],
    "demoBrand": "TrustLegal Advisors",
    "brandAliases": [
      "TrustLegal Advisors",
      "TrustLegal",
      "Advisors"
    ],
    "demoCity": "Delhi",
    "demoPhones": [
      "919876543210",
      "+919876543210",
      "9876543210",
      "+91 98765 43210",
      "98765 43210"
    ],
    "demoEmails": [
      "info@trustlegaladvisors.in"
    ],
    "demoAddresses": [
      "Plot 21, Delhi Industrial Area, Delhi"
    ]
  },
  {
    "id": "41-callcenter-bpo",
    "name": "VoiceConnect BPO",
    "desc": "Call Center & BPO Services — premium editable website template",
    "color": "#4f46e5",
    "emoji": "🎧",
    "category": "Call Center & BPO Services",
    "extraPage": "products",
    "pages": [
      "home",
      "about",
      "contact",
      "gallery",
      "products"
    ],
    "keywords": [
      "call center",
      "bpo",
      "outsourcing",
      "customer support",
      "telecalling",
      "kpo",
      "call centre",
      "call",
      "center",
      "services"
    ],
    "accentVars": [
      "--accent"
    ],
    "demoBrand": "VoiceConnect BPO",
    "brandAliases": [
      "VoiceConnect BPO",
      "VoiceConnect"
    ],
    "demoCity": "Gurugram",
    "demoPhones": [
      "919876543210",
      "+919876543210",
      "9876543210",
      "+91 98765 43210",
      "98765 43210"
    ],
    "demoEmails": [
      "info@voiceconnectbpo.in"
    ],
    "demoAddresses": [
      "Plot 21, Gurugram Industrial Area, Gurugram"
    ]
  },
  {
    "id": "42-bicycles",
    "name": "PedalForce Cycles",
    "desc": "Bicycle, Rickshaw & Spares — premium editable website template",
    "color": "#65a30d",
    "emoji": "🚲",
    "category": "Bicycle, Rickshaw & Spares",
    "extraPage": "products",
    "pages": [
      "home",
      "about",
      "contact",
      "gallery",
      "products"
    ],
    "keywords": [
      "bicycle",
      "bicycles",
      "cycles",
      "cycle",
      "rickshaw",
      "e-bike",
      "bicycle spares",
      "rickshaw spares",
      "spares"
    ],
    "accentVars": [
      "--accent"
    ],
    "demoBrand": "PedalForce Cycles",
    "brandAliases": [
      "PedalForce Cycles",
      "PedalForce",
      "Cycles"
    ],
    "demoCity": "Ludhiana",
    "demoPhones": [
      "919876543210",
      "+919876543210",
      "9876543210",
      "+91 98765 43210",
      "98765 43210"
    ],
    "demoEmails": [
      "info@pedalforcecycles.in"
    ],
    "demoAddresses": [
      "Plot 21, Ludhiana Industrial Area, Ludhiana"
    ]
  },
  {
    "id": "43-rd-labs",
    "name": "InnoTest Labs",
    "desc": "R&D and Testing Labs — premium editable website template",
    "color": "#0284c7",
    "emoji": "🔬",
    "category": "R&D and Testing Labs",
    "extraPage": "products",
    "pages": [
      "home",
      "about",
      "contact",
      "gallery",
      "products"
    ],
    "keywords": [
      "r&d",
      "testing",
      "testing labs",
      "research",
      "quality",
      "certification",
      "calibration",
      "r&d labs",
      "and",
      "labs"
    ],
    "accentVars": [
      "--accent"
    ],
    "demoBrand": "InnoTest Labs",
    "brandAliases": [
      "InnoTest Labs",
      "InnoTest",
      "Labs"
    ],
    "demoCity": "Bengaluru",
    "demoPhones": [
      "919876543210",
      "+919876543210",
      "9876543210",
      "+91 98765 43210",
      "98765 43210"
    ],
    "demoEmails": [
      "info@innotestlabs.in"
    ],
    "demoAddresses": [
      "Plot 21, Bengaluru Industrial Area, Bengaluru"
    ]
  },
  {
    "id": "44-architecture",
    "name": "StudioForma Architects",
    "desc": "Architecture & Interiors — premium editable website template",
    "color": "#c2410c",
    "emoji": "🏛️",
    "category": "Architecture & Interiors",
    "extraPage": "products",
    "pages": [
      "home",
      "about",
      "contact",
      "gallery",
      "products"
    ],
    "keywords": [
      "architecture",
      "architect",
      "interiors",
      "interior design",
      "design studio",
      "planning",
      "home design"
    ],
    "accentVars": [
      "--accent"
    ],
    "demoBrand": "StudioForma Architects",
    "brandAliases": [
      "StudioForma Architects",
      "StudioForma",
      "Architects"
    ],
    "demoCity": "Kochi",
    "demoPhones": [
      "919876543210",
      "+919876543210",
      "9876543210",
      "+91 98765 43210",
      "98765 43210"
    ],
    "demoEmails": [
      "info@studioformaarchitects.in"
    ],
    "demoAddresses": [
      "Plot 21, Kochi Industrial Area, Kochi"
    ]
  },
  {
    "id": "45-hr-recruitment",
    "name": "TalentBridge HR",
    "desc": "HR Planning & Recruitment — premium editable website template",
    "color": "#4f46e5",
    "emoji": "🤝",
    "category": "HR Planning & Recruitment",
    "extraPage": "products",
    "pages": [
      "home",
      "about",
      "contact",
      "gallery",
      "products"
    ],
    "keywords": [
      "hr",
      "recruitment",
      "staffing",
      "hiring",
      "manpower",
      "placement",
      "jobs",
      "human resources",
      "planning"
    ],
    "accentVars": [
      "--accent"
    ],
    "demoBrand": "TalentBridge HR",
    "brandAliases": [
      "TalentBridge HR",
      "TalentBridge"
    ],
    "demoCity": "Bengaluru",
    "demoPhones": [
      "919876543210",
      "+919876543210",
      "9876543210",
      "+91 98765 43210",
      "98765 43210"
    ],
    "demoEmails": [
      "info@talentbridgehr.in"
    ],
    "demoAddresses": [
      "Plot 21, Bengaluru Industrial Area, Bengaluru"
    ]
  },
  {
    "id": "46-rail-shipping-aviation",
    "name": "TransAxis Group",
    "desc": "Rail, Shipping & Aviation — premium editable website template",
    "color": "#0369a1",
    "emoji": "🚆",
    "category": "Rail, Shipping & Aviation",
    "extraPage": "products",
    "pages": [
      "home",
      "about",
      "contact",
      "gallery",
      "products"
    ],
    "keywords": [
      "rail",
      "shipping",
      "aviation",
      "cargo",
      "freight",
      "airline",
      "rail shipping",
      "aviation services"
    ],
    "accentVars": [
      "--accent"
    ],
    "demoBrand": "TransAxis Group",
    "brandAliases": [
      "TransAxis Group",
      "TransAxis"
    ],
    "demoCity": "Visakhapatnam",
    "demoPhones": [
      "919876543210",
      "+919876543210",
      "9876543210",
      "+91 98765 43210",
      "98765 43210"
    ],
    "demoEmails": [
      "info@transaxisgroup.in"
    ],
    "demoAddresses": [
      "Plot 21, Visakhapatnam Industrial Area, Visakhapatnam"
    ]
  },
  {
    "id": "47-housekeeping",
    "name": "SparkleNest Services",
    "desc": "House Keeping Services — premium editable website template",
    "color": "#0891b2",
    "emoji": "🧹",
    "category": "House Keeping Services",
    "extraPage": "products",
    "pages": [
      "home",
      "about",
      "contact",
      "gallery",
      "products"
    ],
    "keywords": [
      "housekeeping",
      "cleaning",
      "house keeping",
      "janitorial",
      "sanitation",
      "maid",
      "facility",
      "deep cleaning",
      "house",
      "keeping",
      "services"
    ],
    "accentVars": [
      "--accent"
    ],
    "demoBrand": "SparkleNest Services",
    "brandAliases": [
      "SparkleNest Services",
      "SparkleNest"
    ],
    "demoCity": "Mumbai",
    "demoPhones": [
      "919876543210",
      "+919876543210",
      "9876543210",
      "+91 98765 43210",
      "98765 43210"
    ],
    "demoEmails": [
      "info@sparklenestservices.in"
    ],
    "demoAddresses": [
      "Plot 21, Mumbai Industrial Area, Mumbai"
    ]
  },
  {
    "id": "48-leather",
    "name": "CraftLeather Co.",
    "desc": "Leather Products — premium editable website template",
    "color": "#92400e",
    "emoji": "👞",
    "category": "Leather Products",
    "extraPage": "products",
    "pages": [
      "home",
      "about",
      "contact",
      "gallery",
      "products"
    ],
    "keywords": [
      "leather",
      "leather products",
      "shoes",
      "footwear",
      "jackets",
      "belts",
      "leather goods",
      "products"
    ],
    "accentVars": [
      "--accent"
    ],
    "demoBrand": "CraftLeather Co.",
    "brandAliases": [
      "CraftLeather Co.",
      "CraftLeather"
    ],
    "demoCity": "Kanpur",
    "demoPhones": [
      "919876543210",
      "+919876543210",
      "9876543210",
      "+91 98765 43210",
      "98765 43210"
    ],
    "demoEmails": [
      "info@craftleatherco.in"
    ],
    "demoAddresses": [
      "Plot 21, Kanpur Industrial Area, Kanpur"
    ]
  },
  {
    "id": "49-contractors",
    "name": "ProBuild Contractors",
    "desc": "Contractors & Freelancers — premium editable website template",
    "color": "#d97706",
    "emoji": "👷",
    "category": "Contractors & Freelancers",
    "extraPage": "products",
    "pages": [
      "home",
      "about",
      "contact",
      "gallery",
      "products"
    ],
    "keywords": [
      "contractors",
      "freelancers",
      "contractor",
      "civil work",
      "labour",
      "building work"
    ],
    "accentVars": [
      "--accent"
    ],
    "demoBrand": "ProBuild Contractors",
    "brandAliases": [
      "ProBuild Contractors",
      "ProBuild",
      "Contractors"
    ],
    "demoCity": "Lucknow",
    "demoPhones": [
      "919876543210",
      "+919876543210",
      "9876543210",
      "+91 98765 43210",
      "98765 43210"
    ],
    "demoEmails": [
      "info@probuildcontractors.in"
    ],
    "demoAddresses": [
      "Plot 21, Lucknow Industrial Area, Lucknow"
    ]
  },
  {
    "id": "50-electronics-components",
    "name": "ChipLine Components",
    "desc": "Electronics Components — premium editable website template",
    "color": "#34d399",
    "emoji": "🔌",
    "category": "Electronics Components",
    "extraPage": "products",
    "pages": [
      "home",
      "about",
      "contact",
      "gallery",
      "products"
    ],
    "keywords": [
      "electronics components",
      "components",
      "chips",
      "pcb",
      "semiconductors",
      "circuit",
      "electronic components",
      "electronics"
    ],
    "accentVars": [
      "--accent"
    ],
    "demoBrand": "ChipLine Components",
    "brandAliases": [
      "ChipLine Components",
      "ChipLine",
      "Components"
    ],
    "demoCity": "Bengaluru",
    "demoPhones": [
      "919876543210",
      "+919876543210",
      "9876543210",
      "+91 98765 43210",
      "98765 43210"
    ],
    "demoEmails": [
      "info@chiplinecomponents.in"
    ],
    "demoAddresses": [
      "Plot 21, Bengaluru Industrial Area, Bengaluru"
    ]
  },
  {
    "id": "51-electrical-equipment",
    "name": "VoltRail Electricals",
    "desc": "Electrical Equipment — premium editable website template",
    "color": "#1d4ed8",
    "emoji": "⚡",
    "category": "Electrical Equipment",
    "extraPage": "products",
    "pages": [
      "home",
      "about",
      "contact",
      "gallery",
      "products"
    ],
    "keywords": [
      "electrical equipment",
      "electrical",
      "switchgear",
      "cables",
      "wires",
      "transformers",
      "lighting",
      "electric",
      "equipment"
    ],
    "accentVars": [
      "--accent"
    ],
    "demoBrand": "VoltRail Electricals",
    "brandAliases": [
      "VoltRail Electricals",
      "VoltRail",
      "Electricals"
    ],
    "demoCity": "Delhi",
    "demoPhones": [
      "919876543210",
      "+919876543210",
      "9876543210",
      "+91 98765 43210",
      "98765 43210"
    ],
    "demoEmails": [
      "info@voltrailelectricals.in"
    ],
    "demoAddresses": [
      "Plot 21, Delhi Industrial Area, Delhi"
    ]
  },
  {
    "id": "52-clinic",
    "name": "CarePoint Clinic",
    "desc": "Hospital, Clinic & Consultation — premium editable website template",
    "color": "#0d9488",
    "emoji": "🩺",
    "category": "Hospital, Clinic & Consultation",
    "extraPage": "products",
    "pages": [
      "home",
      "about",
      "contact",
      "gallery",
      "products"
    ],
    "keywords": [
      "clinic",
      "doctor",
      "doctors",
      "consultation",
      "physician",
      "dental",
      "hospital",
      "healthcare",
      "medical"
    ],
    "accentVars": [
      "--accent"
    ],
    "demoBrand": "CarePoint Clinic",
    "brandAliases": [
      "CarePoint Clinic",
      "CarePoint"
    ],
    "demoCity": "Chandigarh",
    "demoPhones": [
      "919876543210",
      "+919876543210",
      "9876543210",
      "+91 98765 43210",
      "98765 43210"
    ],
    "demoEmails": [
      "info@carepointclinic.in"
    ],
    "demoAddresses": [
      "Plot 21, Chandigarh Industrial Area, Chandigarh"
    ]
  },
  {
    "id": "53-accommodation",
    "name": "Serene Stays Resorts",
    "desc": "Accommodation — premium editable website template",
    "color": "#0f766e",
    "emoji": "🏨",
    "category": "Accommodation",
    "extraPage": "products",
    "pages": [
      "home",
      "about",
      "contact",
      "gallery",
      "products"
    ],
    "keywords": [
      "accommodation",
      "resort",
      "resorts",
      "hotel",
      "stay",
      "guest house",
      "homestay",
      "lodging",
      "rooms"
    ],
    "accentVars": [
      "--accent"
    ],
    "demoBrand": "Serene Stays Resorts",
    "brandAliases": [
      "Serene Stays Resorts",
      "Serene",
      "Stays"
    ],
    "demoCity": "Mussoorie",
    "demoPhones": [
      "919876543210",
      "+919876543210",
      "9876543210",
      "+91 98765 43210",
      "98765 43210"
    ],
    "demoEmails": [
      "info@serenestaysresorts.in"
    ],
    "demoAddresses": [
      "Plot 21, Mussoorie Industrial Area, Mussoorie"
    ]
  },
  {
    "id": "54-fitness",
    "name": "IronPulse Fitness",
    "desc": "Beauty, Fitness & Sports — premium editable website template",
    "color": "#a3e635",
    "emoji": "💪",
    "category": "Beauty, Fitness & Sports",
    "extraPage": "products",
    "pages": [
      "home",
      "about",
      "contact",
      "gallery",
      "products"
    ],
    "keywords": [
      "fitness",
      "gym",
      "yoga",
      "workout",
      "trainer",
      "health club",
      "aerobics",
      "crossfit",
      "beauty",
      "sports"
    ],
    "accentVars": [
      "--accent"
    ],
    "demoBrand": "IronPulse Fitness",
    "brandAliases": [
      "IronPulse Fitness",
      "IronPulse"
    ],
    "demoCity": "Delhi",
    "demoPhones": [
      "919876543210",
      "+919876543210",
      "9876543210",
      "+91 98765 43210",
      "98765 43210"
    ],
    "demoEmails": [
      "info@ironpulsefitness.in"
    ],
    "demoAddresses": [
      "Plot 21, Delhi Industrial Area, Delhi"
    ]
  },
  {
    "id": "55-health-medical",
    "name": "LifeCare Medical",
    "desc": "Health & Medical — premium editable website template",
    "color": "#15803d",
    "emoji": "🏥",
    "category": "Health & Medical",
    "extraPage": "products",
    "pages": [
      "home",
      "about",
      "contact",
      "gallery",
      "products"
    ],
    "keywords": [
      "health",
      "medical",
      "medical supplies",
      "surgical",
      "hospital equipment",
      "wellness",
      "healthcare products",
      "pharmacy"
    ],
    "accentVars": [
      "--accent"
    ],
    "demoBrand": "LifeCare Medical",
    "brandAliases": [
      "LifeCare Medical",
      "LifeCare"
    ],
    "demoCity": "Lucknow",
    "demoPhones": [
      "919876543210",
      "+919876543210",
      "9876543210",
      "+91 98765 43210",
      "98765 43210"
    ],
    "demoEmails": [
      "info@lifecaremedical.in"
    ],
    "demoAddresses": [
      "Plot 21, Lucknow Industrial Area, Lucknow"
    ]
  },
  {
    "id": "56-home-services",
    "name": "FixMate Home Services",
    "desc": "Home Services — premium editable website template",
    "color": "#1d4ed8",
    "emoji": "🛠️",
    "category": "Home Services",
    "extraPage": "products",
    "pages": [
      "home",
      "about",
      "contact",
      "gallery",
      "products"
    ],
    "keywords": [
      "home services",
      "repair",
      "maintenance",
      "plumber",
      "plumbing",
      "electrician",
      "carpenter",
      "ac repair",
      "pest control",
      "repair services",
      "home",
      "services"
    ],
    "accentVars": [
      "--accent"
    ],
    "demoBrand": "FixMate Home Services",
    "brandAliases": [
      "FixMate Home Services",
      "FixMate"
    ],
    "demoCity": "Bengaluru",
    "demoPhones": [
      "919876543210",
      "+919876543210",
      "9876543210",
      "+91 98765 43210",
      "98765 43210"
    ],
    "demoEmails": [
      "info@fixmatehomeservices.in"
    ],
    "demoAddresses": [
      "Plot 21, Bengaluru Industrial Area, Bengaluru"
    ]
  },
  {
    "id": "57-two-wheelers",
    "name": "MotoZone Two-Wheelers",
    "desc": "Automobiles & Two Wheelers — premium editable website template",
    "color": "#f43f5e",
    "emoji": "🏍️",
    "category": "Automobiles & Two Wheelers",
    "extraPage": "products",
    "pages": [
      "home",
      "about",
      "contact",
      "gallery",
      "products"
    ],
    "keywords": [
      "two wheelers",
      "two wheeler",
      "motorcycle",
      "motorcycles",
      "bike",
      "bikes",
      "scooter",
      "scooters",
      "spares",
      "automobiles",
      "two",
      "wheelers"
    ],
    "accentVars": [
      "--accent"
    ],
    "demoBrand": "MotoZone Two-Wheelers",
    "brandAliases": [
      "MotoZone Two-Wheelers",
      "MotoZone",
      "Two-Wheelers"
    ],
    "demoCity": "Chennai",
    "demoPhones": [
      "919876543210",
      "+919876543210",
      "9876543210",
      "+91 98765 43210",
      "98765 43210"
    ],
    "demoEmails": [
      "info@motozonetwo-wheelers.in"
    ],
    "demoAddresses": [
      "Plot 21, Chennai Industrial Area, Chennai"
    ]
  },
  {
    "id": "58-handicrafts",
    "name": "Kalakriti Handicrafts",
    "desc": "Handicrafts & Decoratives — premium editable website template",
    "color": "#b45309",
    "emoji": "🎨",
    "category": "Handicrafts & Decoratives",
    "extraPage": "products",
    "pages": [
      "home",
      "about",
      "contact",
      "gallery",
      "products"
    ],
    "keywords": [
      "handicrafts",
      "handicraft",
      "decoratives",
      "decor",
      "art",
      "artisan",
      "handmade",
      "crafts",
      "souvenirs"
    ],
    "accentVars": [
      "--accent"
    ],
    "demoBrand": "Kalakriti Handicrafts",
    "brandAliases": [
      "Kalakriti Handicrafts",
      "Kalakriti",
      "Handicrafts"
    ],
    "demoCity": "Jodhpur",
    "demoPhones": [
      "919876543210",
      "+919876543210",
      "9876543210",
      "+91 98765 43210",
      "98765 43210"
    ],
    "demoEmails": [
      "info@kalakritihandicrafts.in"
    ],
    "demoAddresses": [
      "Plot 21, Jodhpur Industrial Area, Jodhpur"
    ]
  },
  {
    "id": "59-housewares",
    "name": "HomeEssence Housewares",
    "desc": "Housewares & Supplies — premium editable website template",
    "color": "#0f766e",
    "emoji": "🏠",
    "category": "Housewares & Supplies",
    "extraPage": "products",
    "pages": [
      "home",
      "about",
      "contact",
      "gallery",
      "products"
    ],
    "keywords": [
      "housewares",
      "houseware",
      "home supplies",
      "household",
      "home essentials",
      "storage",
      "home goods",
      "grocery",
      "essentials",
      "supplies"
    ],
    "accentVars": [
      "--accent"
    ],
    "demoBrand": "HomeEssence Housewares",
    "brandAliases": [
      "HomeEssence Housewares",
      "HomeEssence",
      "Housewares"
    ],
    "demoCity": "Ahmedabad",
    "demoPhones": [
      "919876543210",
      "+919876543210",
      "9876543210",
      "+91 98765 43210",
      "98765 43210"
    ],
    "demoEmails": [
      "info@homeessencehousewares.in"
    ],
    "demoAddresses": [
      "Plot 21, Ahmedabad Industrial Area, Ahmedabad"
    ]
  },
  {
    "id": "60-metals-minerals",
    "name": "FerroMet Alloys",
    "desc": "Metals, Alloys & Minerals — premium editable website template",
    "color": "#ea580c",
    "emoji": "🔥",
    "category": "Metals, Alloys & Minerals",
    "extraPage": "products",
    "pages": [
      "home",
      "about",
      "contact",
      "gallery",
      "products"
    ],
    "keywords": [
      "metals",
      "alloys",
      "minerals",
      "steel",
      "iron",
      "aluminium",
      "copper",
      "metal",
      "mining"
    ],
    "accentVars": [
      "--accent"
    ],
    "demoBrand": "FerroMet Alloys",
    "brandAliases": [
      "FerroMet Alloys",
      "FerroMet",
      "Alloys"
    ],
    "demoCity": "Jamshedpur",
    "demoPhones": [
      "919876543210",
      "+919876543210",
      "9876543210",
      "+91 98765 43210",
      "98765 43210"
    ],
    "demoEmails": [
      "info@ferrometalloys.in"
    ],
    "demoAddresses": [
      "Plot 21, Jamshedpur Industrial Area, Jamshedpur"
    ]
  },
  {
    "id": "61-hand-tools",
    "name": "ToolForge Industries",
    "desc": "Hand & Machine Tools — premium editable website template",
    "color": "#facc15",
    "emoji": "🔨",
    "category": "Hand & Machine Tools",
    "extraPage": "products",
    "pages": [
      "home",
      "about",
      "contact",
      "gallery",
      "products"
    ],
    "keywords": [
      "hand tools",
      "machine tools",
      "tools",
      "hardware",
      "spanners",
      "drill",
      "industrial tools",
      "tool",
      "hand",
      "machine"
    ],
    "accentVars": [
      "--accent"
    ],
    "demoBrand": "ToolForge Industries",
    "brandAliases": [
      "ToolForge Industries",
      "ToolForge"
    ],
    "demoCity": "Jalandhar",
    "demoPhones": [
      "919876543210",
      "+919876543210",
      "9876543210",
      "+91 98765 43210",
      "98765 43210"
    ],
    "demoEmails": [
      "info@toolforgeindustries.in"
    ],
    "demoAddresses": [
      "Plot 21, Jalandhar Industrial Area, Jalandhar"
    ]
  }
]

const BY_ID = new Map(PREMIUM_TEMPLATES.map((tpl) => [tpl.id, tpl]))

export const PREMIUM_TEMPLATE_IDS = PREMIUM_TEMPLATES.map((tpl) => tpl.id)

export function premiumTemplateMeta(id: string | null | undefined): PremiumTemplateMeta | undefined {
  return id ? BY_ID.get(String(id)) : undefined
}

export function isPremiumTemplate(id: string | null | undefined): boolean {
  return !!id && BY_ID.has(String(id))
}

export const PREMIUM_PAGE_LABELS: Record<string, string> = {
  home: 'Home',
  about: 'About',
  contact: 'Contact',
  gallery: 'Gallery',
  collection: 'Collection',
  menu: 'Menu',
  products: 'Products',
  projects: 'Projects',
  tests: 'Tests & Packages',
  packages: 'Packages',
  services: 'Services',
  courses: 'Courses',
  showroom: 'Showroom'
}

export function premiumTemplatePages(id: string | null | undefined): { id: string; label: string }[] {
  const meta = premiumTemplateMeta(id)
  if (!meta) return []
  return meta.pages.map((page) => ({ id: page, label: PREMIUM_PAGE_LABELS[page] || page }))
}

/** Exact marketplace category -> best premium template. */
export const PREMIUM_CATEGORY_MAP: Record<string, string> = {
  'grocery & essentials': '59-housewares',
  'restaurants': '02-restaurant',
  'home services': '56-home-services',
  'textiles & apparel': '14-apparel',
  'food & sweets': '02-restaurant',
  'food & beverages': '02-restaurant',
  'automobile': '10-automobile',
  'electronics': '15-electronics',
  'health & wellness': '27-ayurveda',
  'handicrafts & art': '58-handicrafts',
  'beauty & personal care': '04-cosmetics',
  'real estate': '05-construction',
  'doctors': '52-clinic',
  'wedding planning': '35-events-weddings',
  'education': '08-education',
  'travel booking': '07-travel-tourism',
  'b2b suppliers': '13-industrial-supplies',
  'repair services': '56-home-services',
  'accommodation': '53-accommodation',
  'astrology': '01-gems-jewellery',
  'automobiles & two wheelers': '10-automobile',
  'beauty, fitness & sports': '54-fitness',
  'business & legal': '40-financial-legal',
  'events & weddings': '35-events-weddings',
  'food & restaurants': '02-restaurant',
  'health & medical': '55-health-medical',
  'transportation & shipping': '38-logistics',
  'travel': '07-travel-tourism',
  'building and construction': '05-construction',
  'building & construction': '05-construction',
  'drugs & pharmaceuticals': '11-pharma',
  'hospital & diagnostics': '06-diagnostics',
  'industrial plants & machinery': '12-machinery',
  'industrial supplies': '13-industrial-supplies',
  'apparel & garments': '14-apparel',
  'electronics & electrical': '15-electronics',
  'packaging machines & goods': '16-packaging',
  'chemicals, dyes & solvents': '17-chemicals',
  'mechanical parts & spares': '18-mechanical-parts',
  'lab instruments & supplies': '19-lab-instruments',
  'furniture & supplies': '20-furniture',
  'automobile, parts & spares': '10-automobile',
  'agriculture & farming': '09-agriculture',
  'housewares & supplies': '59-housewares',
  'metals, alloys & minerals': '60-metals-minerals',
  'hand & machine tools': '61-hand-tools',
  'handicrafts & decoratives': '58-handicrafts',
  'kitchen utensils & appliances': '21-kitchenware',
  'textiles, yarn & fabrics': '22-textiles',
  'books & stationery': '23-books-stationery',
  'cosmetics & personal care': '04-cosmetics',
  'home textile & furnishing': '24-home-textile',
  'engineering services': '25-engineering-services',
  'gems, jewelry & astrology': '01-gems-jewellery',
  'computer & it solutions': '03-it-solutions',
  'fashion accessories & gear': '26-fashion-accessories',
  'herbal & ayurvedic product': '27-ayurveda',
  'herbal & ayurvedic products': '27-ayurveda',
  'security systems & services': '28-security-systems',
  'sports goods, toys & games': '29-sports-toys',
  'telecom equipment & goods': '30-telecom-equipment',
  'paper & paper products': '31-paper-products',
  'bags, belts & wallets': '32-bags-wallets',
  'media, pr & publishing': '33-media-pr',
  'marble, granite & stones': '34-marble-stones',
  'event planner & organizer': '35-events-weddings',
  'it & telecom services': '36-telecom-services',
  'product rental & leasing': '37-rentals',
  'transportation & logistics': '38-logistics',
  'business & audit services': '39-business-audit',
  'financial & legal services': '40-financial-legal',
  'education & training': '08-education',
  'travel, tourism & hotels': '07-travel-tourism',
  'call center & bpo services': '41-callcenter-bpo',
  'bicycle, rickshaw & spares': '42-bicycles',
  'r&d and testing labs': '43-rd-labs',
  'architecture & interiors': '44-architecture',
  'hr planning & recruitment': '45-hr-recruitment',
  'rail, shipping & aviation': '46-rail-shipping-aviation',
  'house keeping services': '47-housekeeping',
  'leather products': '48-leather',
  'contractors & freelancers': '49-contractors',
  'electronics components': '50-electronics-components',
  'electrical equipment': '51-electrical-equipment',
  'hospital,clinic & consultation': '52-clinic',
  'hospital, clinic & consultation': '52-clinic'
}

/** Specific subcategory/name/tag cues that beat the broad category map. */
const PREMIUM_OVERRIDES: Array<[RegExp, string]> = [
  [/two[\s-]?wheel|motor\s?cycle|scooter|\bbikes?\b/i, '57-two-wheelers'],
  [/bicycle|rickshaw|\bcycles?\b/i, '42-bicycles'],
  [/\bgym\b|fitness|yoga|workout|crossfit/i, '54-fitness'],
  [/resort|hotel|homestay|guest\s*house|lodging|accommodation/i, '53-accommodation'],
  [/diagnostic|pathology|blood\s*test|scan\s*cent/i, '06-diagnostics'],
  [/pharma|medicine|tablet|capsule|drug/i, '11-pharma'],
  [/clinic|dental|doctor|physician|hospital/i, '52-clinic'],
  [/jewel|gem|astrolog|gold\s*smith/i, '01-gems-jewellery'],
  [/restaurant|cafe|dining|bakery|sweet\s*shop|catering|biryani/i, '02-restaurant'],
  [/software|\bit\b|computer|web\s*dev|app\s*dev|cyber/i, '03-it-solutions'],
  [/architect|interior\s*design/i, '44-architecture'],
  [/plumber|electrician|carpenter|ac\s*repair|pest\s*control|home\s*service|repair/i, '56-home-services'],
  [/cleaning|house\s*keep|janitorial/i, '47-housekeeping'],
  [/handicraft|handmade|artisan/i, '58-handicrafts'],
  [/cosmetic|skin\s*care|makeup|salon|beauty/i, '04-cosmetics'],
  [/ayurved|herbal/i, '27-ayurveda'],
  [/grocery|kirana|general\s*store|supermarket/i, '59-housewares'],
  [/logistic|courier|freight|movers|packers|transport/i, '38-logistics'],
  [/travel|tour\s*operator|holiday|visa|ticket/i, '07-travel-tourism'],
  [/coaching|school|college|academy|tuition|institute/i, '08-education']
]

// Premium template matched to each trade archetype recognised from the
// provider's requirement brief. This keeps the AI-design card, the generated
// copy and the recommended template on the same business type instead of
// falling back to the default Grocery template.
const ARCHETYPE_PREMIUM_TEMPLATE: Record<string, string> = {
  grocery: '59-housewares',
  restaurant: '02-restaurant',
  'cafe-bakery': '02-restaurant',
  sweets: '02-restaurant',
  fashion: '14-apparel',
  jewellery: '01-gems-jewellery',
  'beauty-salon': '04-cosmetics',
  'spa-wellness': '27-ayurveda',
  'gym-fitness': '54-fitness',
  doctors: '52-clinic',
  pharmacy: '11-pharma',
  'home-services': '56-home-services',
  'interior-design': '44-architecture',
  'construction-materials': '05-construction',
  'real-estate': '05-construction',
  automobile: '10-automobile',
  electronics: '15-electronics',
  'software-digital': '03-it-solutions',
  'b2b-industrial': '13-industrial-supplies',
  'packaging-printing': '16-packaging',
  agriculture: '09-agriculture',
  logistics: '38-logistics',
  education: '08-education',
  'travel-hotel': '07-travel-tourism',
  'wedding-events': '35-events-weddings',
  photography: '35-events-weddings',
  'professional-services': '39-business-audit',
  'finance-insurance': '40-financial-legal',
  'furniture-decor': '20-furniture',
  'laundry-cleaning': '47-housekeeping',
  pets: '52-clinic',
  'books-sports': '23-books-stationery',
  'security-manpower': '28-security-systems',
  'ngo-social': '35-events-weddings',
  'hotel-stay': '53-accommodation',
  'solar-energy': '51-electrical-equipment',
  'florist-gifts': '58-handicrafts'
}

// Some archetypes cover several IndiaMART-style industries. These finer rules
// pick the most specific premium template within the recognised archetype.
const REQUIREMENT_TEMPLATE_REFINEMENTS: Record<string, Array<[RegExp, string]>> = {
  'b2b-industrial': [
    [/\b(call\s*cent(er|re)|bpo|kpo|data\s*entry|back\s*office)\b/i, '41-callcenter-bpo'],
    [/\b(chemical|chemicals|dyes?|solvents?)\b/i, '17-chemicals'],
    [/\b(r&d|research\s*(lab|and\s*development)|testing\s*lab)\b/i, '43-rd-labs'],
    [/\b(lab\s*instruments?|laboratory\s*(equipment|instruments?)|scientific\s*instruments?)\b/i, '19-lab-instruments'],
    [/\b(pcb|electronic\s*components?|semiconductor|circuit\s*boards?)\b/i, '50-electronics-components'],
    [/\b(telecom\s*equipment|routers?|network\s*equipment|modem)\b/i, '30-telecom-equipment'],
    [/\b(media|public\s*relations?|publishing|newspaper|magazine)\b/i, '33-media-pr'],
    [/\b(paper\s*mill|paper\s*products?|paper\s*manufactur)\b/i, '31-paper-products'],
    [/\b(metals?|alloys?|minerals?|iron\s*ore|steel\s*supplier|copper|aluminium)\b/i, '60-metals-minerals'],
    [/\b(hand\s*tools?|power\s*tools?|machine\s*tools?)\b/i, '61-hand-tools'],
    [/\b(engineering\s*services?|fabrication|welding|cnc\s*job)\b/i, '25-engineering-services'],
    [/\b(machinery|packaging\s*machine|cnc|lathe|industrial\s*machine)\b/i, '12-machinery'],
    [/\b(mechanical\s*parts?|bearings?|gears?|fasteners?|spare\s*parts?)\b/i, '18-mechanical-parts'],
    [/\b(rental|rentals|leasing|on\s*hire)\b/i, '37-rentals'],
    [/\b(rail|shipping|aviation|airline|air\s*cargo|freight\s*forwarder)\b/i, '46-rail-shipping-aviation'],
    [/\b(leather|leather\s*goods)\b/i, '48-leather'],
    [/\b(bags?|wallets?|belts?)\b/i, '32-bags-wallets']
  ],
  'software-digital': [
    [/\b(call\s*cent(er|re)|bpo|kpo|data\s*entry|back\s*office)\b/i, '41-callcenter-bpo'],
    [/\b(isp|broadband|telecom\s*services?|internet\s*service|voip)\b/i, '36-telecom-services']
  ],
  'professional-services': [
    [/\b(hr|human\s*resources?|recruitment|staffing|placement|job\s*consultancy)\b/i, '45-hr-recruitment']
  ],
  doctors: [
    [/\b(diagnostic|diagnostics|pathology|blood\s*test|scan\s*cent(er|re)|lab\s*report|medical\s*lab|x-?ray|radiology)\b/i, '06-diagnostics'],
    [/\b(dental|clinic|doctor|hospital|physician|physio|physiotherapist)\b/i, '52-clinic']
  ],
  'security-manpower': [
    [/\b(cctv|security|guards?|watchman|bouncers?|surveillance)\b/i, '28-security-systems'],
    [/\b(hr|human\s*resources?|recruitment|placement|staffing|manpower|men[\s-]?power|man[\s-]?power|menpower|workforce|(?:labour|labor)|(?:staff|worker|workers|employee)\s*supply)\b/i, '45-hr-recruitment']
  ],
  automobile: [
    [/\b(two[\s-]?wheelers?|motor\s?cycles?|scooters?|bikes?|puncture|tyre|tire|denting|wheel\s*alignment)\b/i, '57-two-wheelers'],
    [/\b(bicycles?|cycles?|rickshaws?)\b/i, '42-bicycles']
  ],
  'books-sports': [
    [/\b(sports?|toys?|games?|cricket\s*bat|football|badminton)\b/i, '29-sports-toys'],
    [/\b(books?|stationery)\b/i, '23-books-stationery']
  ],
  'furniture-decor': [
    [/\b(handicrafts?|handmade|artisans?|pottery|decoratives?|home\s*decor|wall\s*art)\b/i, '58-handicrafts'],
    [/\b(furniture|sofa|mattress|curtain|bedsheet|furnishing)\b/i, '20-furniture']
  ],
  'construction-materials': [
    [/\b(marble|granite|stones?|tiles?)\b/i, '34-marble-stones']
  ],
  logistics: [
    [/\b(rail|shipping\s*line|aviation|airline|air\s*cargo|freight\s*forwarder)\b/i, '46-rail-shipping-aviation']
  ],
  'home-services': [
    [/\b(cleaning|housekeeping|laundry|dry\s*clean|dhobi|sanitization)\b/i, '47-housekeeping']
  ]
}

function requirementTemplate(requirement: string): string | null {
  if (!requirement) return null
  const match = detectRequirementArchetype(requirement)
  if (!match) return null
  for (const [re, id] of REQUIREMENT_TEMPLATE_REFINEMENTS[match.id] || []) {
    if (re.test(requirement)) return id
  }
  return ARCHETYPE_PREMIUM_TEMPLATE[match.id] || null
}

function normKey(value: string): string {
  return value.toLowerCase().replace(/[^a-z0-9&]+/g, ' ').replace(/\s+/g, ' ').trim()
}

/** Picks the best-matching premium template for a listing. */
export function pickPremiumTemplate(input: {
  name?: string | null
  category?: string | null
  subcategory?: string | null
  tags?: string | null
  description?: string | null
  requirement?: string | null
}): string {
  const category = normKey(String(input.category || ''))
  const sub = String(input.subcategory || '')
  const tags = String(input.tags || '')
  const name = String(input.name || '')
  const desc = String(input.description || '')
  const requirement = String(input.requirement || '')
  const strong = [sub, name, tags, desc].join(' ')
  for (const [re, id] of PREMIUM_OVERRIDES) {
    if (re.test(strong)) return id
  }
  const requirementTemplateId = requirementTemplate(requirement)
  if (requirementTemplateId) return requirementTemplateId
  const mapped = PREMIUM_CATEGORY_MAP[category]
  if (mapped) return mapped
  const haystack = [category, sub, tags, name, desc, requirement].join(' ').toLowerCase()
  let best = '59-housewares'
  let bestScore = 0
  for (const tpl of PREMIUM_TEMPLATES) {
    let score = 0
    for (const kw of tpl.keywords) {
      const k = kw.toLowerCase()
      if (!k) continue
      if (haystack.includes(k)) score += k.length > 6 ? 3 : 2
    }
    if (score > bestScore) {
      bestScore = score
      best = tpl.id
    }
  }
  return best
}

/** Every template category in catalogue order (one premium template each). */
export const PREMIUM_TEMPLATE_CATEGORIES: string[] = PREMIUM_TEMPLATES.map((tpl) => tpl.category)

/** Category label for a template id, or an empty string for legacy templates. */
export function premiumTemplateCategory(id: string | null | undefined): string {
  return premiumTemplateMeta(id)?.category || ''
}

/**
 * Templates that belong to a chosen category. Accepts either a template
 * category (exact, case-insensitive) or a marketplace business category
 * (resolved through the same mapping the AI director uses).
 */
export function premiumTemplatesForCategory(category: string | null | undefined): PremiumTemplateMeta[] {
  const key = normKey(String(category || ''))
  if (!key) return PREMIUM_TEMPLATES
  const exact = PREMIUM_TEMPLATES.filter((tpl) => normKey(tpl.category) === key)
  if (exact.length > 0) return exact
  const mappedId = PREMIUM_CATEGORY_MAP[key]
  if (mappedId) {
    const meta = premiumTemplateMeta(mappedId)
    if (meta) return [meta]
  }
  return []
}

/** Template category that best fits a business's own category/details. */
export function premiumCategoryForBusiness(input: {
  name?: string | null
  category?: string | null
  subcategory?: string | null
  tags?: string | null
  description?: string | null
  requirement?: string | null
}): string {
  return premiumTemplateCategory(pickPremiumTemplate(input))
}
