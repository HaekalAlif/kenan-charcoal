/**
 * @typedef {Object} TechnicalSpec
 * @property {string} label
 * @property {string} value
 */

/**
 * @typedef {Object} SizeCard
 * @property {string} size
 * @property {string} pcsPerKg
 */

/**
 * @typedef {Object} CoconutVariant
 * @property {string} number
 * @property {string} name
 * @property {string} [hsCode]
 * @property {string} weight
 * @property {string} [grade]
 * @property {string} [diameter]
 * @property {string} [brix]
 * @property {string} note
 */

/**
 * @typedef {Object} Product
 * @property {string} id
 * @property {string} number - Catalog index 01–07
 * @property {string} name
 * @property {string} category
 * @property {string} layoutType - "pair-frames" | "collage-trio" | "single-focal-variants"
 * @property {string} displayTitle
 * @property {string} displaySubtitle
 * @property {string} tag
 * @property {string} strip
 * @property {string} description
 * @property {string} [hsCode]
 * @property {TechnicalSpec[]} specs
 * @property {string[]} sizes
 * @property {string} packaging
 * @property {string[]} [gallerySlots] - Two image slot ids for pair-frames
 * @property {"square"|"portrait"} [galleryAspect]
 * @property {SizeCard[]} [sizeCards] - Shisha 3-up size boxes
 * @property {{ heroCutout: string, insetLeft: string, insetRight: string }} [collage]
 * @property {string[]} [keyFeatures] - Activated carbon split panel
 * @property {string} [focalSlot] - Fresh coconut cutout slot
 * @property {CoconutVariant[]} [variants] - Fresh coconut 3-column block
 */

/** Shared micro-strip printed at the bottom of every catalog band. */
export const CATALOG_FOOTER_STRIP =
  "100% NATURAL · PREMIUM QUALITY · ECO-FRIENDLY · EXPORT STANDARD";

export const categories = [
  "All",
  "Shisha & Hookah",
  "BBQ & Wood",
  "Industrial",
  "Fresh Coconut",
];

/** @type {Product[]} */
export const products = [
  {
    id: "coconut-charcoal-briquette",
    number: "01",
    name: "Coconut Charcoal Briquette",
    category: "Shisha & Hookah",
    layoutType: "pair-frames",
    displayTitle: "COCONUT CHARCOAL BRIQUETTE",
    displaySubtitle: "SHISHA / HOOKAH",
    tag: "PREMIUM",
    strip: "Export Ready · Consistent Heat · Low Ash · Consistent Quality",
    description:
      "Premium 100% natural coconut shell briquettes for shisha and hookah, crafted for long burn and minimal ash.",
    hsCode: "4402.20.10",
    specs: [
      { label: "Ash Content", value: "< 2.5%" },
      { label: "Fixed Carbon", value: "85%" },
      { label: "Moisture", value: "< 6%" },
      { label: "Burning Time", value: "2 – 3 Hours" },
      { label: "Caloric Value", value: "7,200 kcal/kg" },
    ],
    sizes: [
      "25×25×25 mm (72 pcs/kg)",
      "26×26×26 mm (64 pcs/kg)",
      "27×27×27 mm (54 pcs/kg)",
      "Finger / Hexagonal / Custom",
    ],
    packaging: "Full OEM (Inner Box + Master Carton 10kg/20kg)",
    gallerySlots: ["shisha-briquettes-stack", "shisha-briquettes-pack"],
    galleryAspect: "square",
    sizeCards: [
      { size: "25 × 25 × 25 mm", pcsPerKg: "72 pcs/kg" },
      { size: "26 × 26 × 26 mm", pcsPerKg: "64 pcs/kg" },
      { size: "27 × 27 × 27 mm", pcsPerKg: "54 pcs/kg" },
    ],
  },
  {
    id: "coconut-shell-charcoal-lump",
    number: "02",
    name: "Coconut Shell Charcoal (Raw Lump)",
    category: "BBQ & Wood",
    layoutType: "pair-frames",
    displayTitle: "COCONUT SHELL CHARCOAL",
    displaySubtitle: "RAW LUMP",
    tag: "RAW MATERIAL",
    strip: "High Caloric Value · Low Smoke · Industrial Grade",
    description:
      "100% natural raw coconut shell lump charcoal for carbon active raw material and industrial fuel.",
    hsCode: "4402.20.90",
    specs: [
      { label: "Ash Content", value: "1.28%" },
      { label: "Moisture", value: "8.06%" },
      { label: "Fixed Carbon", value: "80.45%" },
      { label: "Volatile Matter", value: "10.21%" },
      { label: "Caloric Value", value: "> 7,000 kcal/kg" },
    ],
    sizes: ["20 – 100 mm (Irregular Lump)"],
    packaging: "PP Woven Bag (25 kg / 50 kg)",
    gallerySlots: ["coconut-shell-lump-pile", "coconut-shell-lump-detail"],
    galleryAspect: "square",
  },
  {
    id: "bbq-briquette",
    number: "03",
    name: "Barbeque (BBQ) Briquette",
    category: "BBQ & Wood",
    layoutType: "pair-frames",
    displayTitle: "BARBEQUE BRIQUETTE",
    displaySubtitle: "CUBE & HEXAGONAL",
    tag: "GRILL READY",
    strip: "Long Burn · White Ash · Restaurant Grade",
    description:
      "High-grade BBQ briquette blend of coconut shell and hardwood charcoal for restaurants and grilling.",
    hsCode: "4402.90.90",
    specs: [
      { label: "Moisture Content", value: "< 8%" },
      { label: "Ash Content", value: "< 5%" },
      { label: "Fixed Carbon", value: "> 75%" },
      { label: "Burning Time", value: "Up to 2 Hours" },
      { label: "Ash Color", value: "Gray-White" },
    ],
    sizes: ["Cube (25/26/27 mm)", "Hexagonal (30×50 mm)"],
    packaging: "10 kg / 15 kg Master Carton",
    gallerySlots: ["bbq-briquette-shapes", "bbq-briquette-grill"],
    galleryAspect: "square",
  },
  {
    id: "bbq-sawdust-briquette",
    number: "04",
    name: "Barbeque Sawdust Briquette",
    category: "BBQ & Wood",
    layoutType: "pair-frames",
    displayTitle: "BARBEQUE SAWDUST BRIQUETTE",
    displaySubtitle: "HEXAGONAL HARDWOOD",
    tag: "ECO FUEL",
    strip: "Smokeless · Odorless · 2 – 3 Hours Burn",
    description:
      "Eco-friendly hardwood sawdust briquette providing steady, long-lasting heat for BBQ and heating.",
    hsCode: "4402.90.10",
    specs: [
      { label: "Ash Content", value: "< 3%" },
      { label: "Fixed Carbon", value: "> 85%" },
      { label: "Burning Time", value: "2 – 3 Hours" },
      { label: "Characteristics", value: "Smokeless, Odorless" },
    ],
    sizes: ["20 × 5 cm", "15 × 5 cm", "10 × 5 cm"],
    packaging: "10 kg Master Carton + Inner Plastic",
    gallerySlots: ["sawdust-briquette-hand", "sawdust-briquette-stack"],
    galleryAspect: "portrait",
  },
  {
    id: "hardwood-charcoal",
    number: "05",
    name: "Hardwood Charcoal",
    category: "BBQ & Wood",
    layoutType: "collage-trio",
    displayTitle: "HARDWOOD CHARCOAL",
    displaySubtitle: "MIXED TROPICAL WOOD",
    tag: "NATURAL LUMP",
    strip: "3 – 4 Hours Burn · Restaurant & Catering Grade",
    description:
      "Natural mixed hardwood charcoal (Sono, Tamarind, Mahogany, Rambutan) for professional grilling.",
    hsCode: "4402.90.90",
    specs: [
      { label: "Ash Content", value: "5.55%" },
      { label: "Moisture", value: "9.65%" },
      { label: "Fixed Carbon", value: "84.77% (Dry)" },
      { label: "Volatile Matter", value: "8.21%" },
      { label: "Burning Time", value: "3 – 4 Hours" },
    ],
    sizes: ["Lump / Stick (5 cm Up)"],
    packaging: "PP Woven Bag / Kraft Paper Bag (20 kg / 30 kg)",
    collage: {
      heroCutout: "hardwood-charcoal-hero-cutout",
      insetLeft: "hardwood-charcoal-sticks",
      insetRight: "hardwood-charcoal-crushed",
    },
  },
  {
    id: "coconut-shell-activated-carbon",
    number: "06",
    name: "Coconut Shell Activated Carbon",
    category: "Industrial",
    layoutType: "pair-frames",
    displayTitle: "COCONUT SHELL ACTIVATED CARBON",
    displaySubtitle: "GRANULAR MESH 8×30",
    tag: "INDUSTRIAL",
    strip: "High Iodine Value · Water & Air Filtration",
    description:
      "High-grade granular activated carbon from coconut shell for water treatment and air purification.",
    hsCode: "3802.10.00",
    specs: [
      { label: "Iodine Value", value: "1210.55 mg/g" },
      { label: "Methylene Blue", value: "207.42 mL/g" },
      { label: "Mesh Size", value: "8 × 30" },
      { label: "Moisture", value: "< 5%" },
      { label: "Ash Content", value: "< 3%" },
    ],
    sizes: ["Granular Mesh 8×30 / 4×8 / 6×12"],
    packaging: "20 kg / 25 kg PP Bag with Inner Liner",
    gallerySlots: ["activated-carbon-granules", "activated-carbon-bags"],
    galleryAspect: "square",
    keyFeatures: [
      "100% coconut shell based carbon",
      "High surface area for fast adsorption",
      "Consistent 8×30 granular mesh",
      "Water, air, food & mining applications",
    ],
  },
  {
    id: "fresh-coconut",
    number: "07",
    name: "Fresh Coconut (Mature & Young)",
    category: "Fresh Coconut",
    layoutType: "single-focal-variants",
    displayTitle: "FRESH COCONUT",
    displaySubtitle: "MATURE & YOUNG",
    tag: "FRESH HARVEST",
    strip: "Sweet Water · Firm Flesh · Export Sorting",
    description:
      "Indonesian fresh coconuts curated in 3 main variants for food processing, retail, and beverages.",
    hsCode: "0801.19.90 / 0801.12.00",
    specs: [
      {
        label: "Semi-Husked",
        value: "400–1,200+ g (Grade A/B/C, Dia 12–15cm)",
      },
      {
        label: "Fully Husked",
        value: "400–1,000 g (100% Cleaned, Dia 10–14cm)",
      },
      { label: "Whole Young", value: "800–1,200 g (Brix 5–7% Sweet Water)" },
    ],
    sizes: ["Grade A, B, C (Custom Sorting)"],
    packaging: "Net Bag / Carton Box / Bulk Loading",
    focalSlot: "fresh-coconut-hero-cutout",
    variants: [
      {
        number: "01",
        name: "Semi-Husked Coconut",
        hsCode: "0801.19.90",
        weight: "400 – 1,200+ g",
        grade: "Grade A / B / C",
        diameter: "12 – 15 cm",
        note: "Partial husk retained to protect the coconut eyes during transit.",
      },
      {
        number: "02",
        name: "Fully Husked Coconut",
        hsCode: "0801.19.90",
        weight: "400 – 1,000 g",
        diameter: "10 – 14 cm",
        note: "100% cleaned husk for food processing and oil extraction lines.",
      },
      {
        number: "03",
        name: "Whole Young Coconut",
        hsCode: "0801.12.00",
        weight: "800 – 1,200 g",
        brix: "Brix 5 – 7%",
        note: "Sweet water and tender flesh for fresh consumption and beverage industry.",
      },
    ],
  },
];
