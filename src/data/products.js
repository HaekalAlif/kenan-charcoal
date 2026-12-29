/**
 * @typedef {Object} TechnicalSpec
 * @property {string} label
 * @property {string} value
 */

/**
 * @typedef {Object} Product
 * @property {string} id
 * @property {string} name
 * @property {string} category
 * @property {string} description
 * @property {string} [hsCode]
 * @property {TechnicalSpec[]} specs
 * @property {string[]} sizes
 * @property {string} packaging
 */

export const categories = [
  "All",
  "Shisha & Hookah",
  "BBQ & Wood",
  "Industrial",
  "Fresh Coconut"
];

export const products = [
  {
    id: "coconut-charcoal-briquette",
    name: "Coconut Charcoal Briquette",
    category: "Shisha & Hookah",
    description: "Premium 100% natural coconut shell briquettes for shisha and hookah, crafted for long burn and minimal ash.",
    hsCode: "4402.20.10",
    specs: [
      { label: "Ash Content", value: "< 2.5%" },
      { label: "Fixed Carbon", value: "85%" },
      { label: "Moisture", value: "< 6%" },
      { label: "Burning Time", value: "2 – 3 Hours" },
      { label: "Caloric Value", value: "7,200 kcal/kg" }
    ],
    sizes: [
      "25×25×25 mm (72 pcs/kg)",
      "26×26×26 mm (64 pcs/kg)",
      "27×27×27 mm (54 pcs/kg)",
      "Finger / Hexagonal / Custom"
    ],
    packaging: "Full OEM (Inner Box + Master Carton 10kg/20kg)"
  },
  {
    id: "coconut-shell-charcoal-lump",
    name: "Coconut Shell Charcoal (Raw Lump)",
    category: "BBQ & Wood",
    description: "100% natural raw coconut shell lump charcoal for carbon active raw material and industrial fuel.",
    hsCode: "4402.20.90",
    specs: [
      { label: "Ash Content", value: "1.28%" },
      { label: "Moisture", value: "8.06%" },
      { label: "Fixed Carbon", value: "80.45%" },
      { label: "Volatile Matter", value: "10.21%" },
      { label: "Caloric Value", value: "> 7,000 kcal/kg" }
    ],
    sizes: ["20 – 100 mm (Irregular Lump)"],
    packaging: "PP Woven Bag (25 kg / 50 kg)"
  },
  {
    id: "bbq-briquette",
    name: "Barbeque (BBQ) Briquette",
    category: "BBQ & Wood",
    description: "High-grade BBQ briquette blend of coconut shell and hardwood charcoal for restaurants and grilling.",
    hsCode: "4402.90.90",
    specs: [
      { label: "Moisture Content", value: "< 8%" },
      { label: "Ash Content", value: "< 5%" },
      { label: "Fixed Carbon", value: "> 75%" },
      { label: "Burning Time", value: "Up to 2 Hours" },
      { label: "Ash Color", value: "Gray-White" }
    ],
    sizes: [
      "Cube (25/26/27 mm)",
      "Hexagonal (30×50 mm)"
    ],
    packaging: "10 kg / 15 kg Master Carton"
  },
  {
    id: "bbq-sawdust-briquette",
    name: "Barbeque Sawdust Briquette",
    category: "BBQ & Wood",
    description: "Eco-friendly hardwood sawdust briquette providing steady, long-lasting heat for BBQ and heating.",
    hsCode: "4402.90.10",
    specs: [
      { label: "Ash Content", value: "< 3%" },
      { label: "Fixed Carbon", value: "> 85%" },
      { label: "Burning Time", value: "2 – 3 Hours" },
      { label: "Characteristics", value: "Smokeless, Odorless" }
    ],
    sizes: [
      "20 × 5 cm",
      "15 × 5 cm",
      "10 × 5 cm"
    ],
    packaging: "10 kg Master Carton + Inner Plastic"
  },
  {
    id: "hardwood-charcoal",
    name: "Hardwood Charcoal",
    category: "BBQ & Wood",
    description: "Natural mixed hardwood charcoal (Sono, Tamarind, Mahogany, Rambutan) for professional grilling.",
    hsCode: "4402.90.90",
    specs: [
      { label: "Ash Content", value: "5.55%" },
      { label: "Moisture", value: "9.65%" },
      { label: "Fixed Carbon", value: "84.77% (Dry)" },
      { label: "Volatile Matter", value: "8.21%" },
      { label: "Burning Time", value: "3 – 4 Hours" }
    ],
    sizes: ["Lump / Stick (5 cm Up)"],
    packaging: "PP Woven Bag / Kraft Paper Bag (20 kg / 30 kg)"
  },
  {
    id: "coconut-shell-activated-carbon",
    name: "Coconut Shell Activated Carbon",
    category: "Industrial",
    description: "High-grade granular activated carbon from coconut shell for water treatment and air purification.",
    hsCode: "3802.10.00",
    specs: [
      { label: "Iodine Value", value: "1210.55 mg/g" },
      { label: "Methylene Blue", value: "207.42 mL/g" },
      { label: "Mesh Size", value: "8 × 30" },
      { label: "Moisture", value: "< 5%" },
      { label: "Ash Content", value: "< 3%" }
    ],
    sizes: ["Granular Mesh 8×30 / 4×8 / 6×12"],
    packaging: "20 kg / 25 kg PP Bag with Inner Liner"
  },
  {
    id: "fresh-coconut",
    name: "Fresh Coconut (Mature & Young)",
    category: "Fresh Coconut",
    description: "Indonesian fresh coconuts curated in 3 main variants for food processing, retail, and beverages.",
    hsCode: "0801.19.90 / 0801.12.00",
    specs: [
      { label: "Semi-Husked", value: "400–1,200+ g (Grade A/B/C, Dia 12–15cm)" },
      { label: "Fully Husked", value: "400–1,000 g (100% Cleaned, Dia 10–14cm)" },
      { label: "Whole Young", value: "800–1,200 g (Brix 5–7% Sweet Water)" }
    ],
    sizes: ["Grade A, B, C (Custom Sorting)"],
    packaging: "Net Bag / Carton Box / Bulk Loading"
  }
];

export const processSteps = [
  {
    step: 1,
    title: "Raw Material Selection",
    description: "Rigorous sorting of mature Indonesian coconut shells and selected hardwoods to ensure high carbon density and minimal impurities."
  },
  {
    step: 2,
    title: "Carbonization",
    description: "Controlled traditional and modern kiln pyrolysis ensuring complete carbonization without raw wood residues."
  },
  {
    step: 3,
    title: "Crushing & Sieving",
    description: "Milling charcoal into precise particle sizes and screening out dust to prepare homogeneous charcoal powder."
  },
  {
    step: 4,
    title: "Mixing with Natural Binder",
    description: "Blending charcoal powder with 100% natural food-grade tapioca binder and purified water for optimal binding."
  },
  {
    step: 5,
    title: "Briquetting & Molding",
    description: "High-pressure mechanical extrusion and hydraulic molding into 25mm, 26mm, 27mm cubes or hexagonal profiles."
  },
  {
    step: 6,
    title: "Drying & Curing",
    description: "Careful thermal drying process reducing moisture content below strict export threshold (< 6%)."
  },
  {
    step: 7,
    title: "Quality Control & Inspection",
    description: "Laboratory testing for moisture, ash content, fixed carbon, drop test, and ignition performance."
  },
  {
    step: 8,
    title: "Packaging & Customization",
    description: "Packing into inner boxes and master cartons with buyer's private label (OEM) or standard branding."
  },
  {
    step: 9,
    title: "Storage & Export Preparation",
    description: "Safe warehouse storage and container loading (20\" / 40\" FCL) with fumigation and phytosanitary certification."
  }
];

export const packagingTiers = [
  {
    tier: "Full Packaging (OEM / Private Label)",
    description: "Custom-designed inner box featuring your brand logo and artwork, packed inside heavy-duty master cartons. Ideal for retail distribution."
  },
  {
    tier: "Bulk Packaging",
    description: "Briquettes wrapped securely in protective plastic blocks or bundles, arranged neatly inside sturdy master cartons."
  },
  {
    tier: "Bulk Loose Packaging",
    description: "Briquettes neatly stacked directly inside master cartons without individual inner boxes for maximum volume efficiency."
  },
  {
    tier: "Woven Bag Packaging",
    description: "Durable PP woven bags filled with raw lump charcoal, hardwood, or activated carbon for industrial and bulk shipping."
  }
];

export const tradeTerms = {
  capacity: "100 Tons / Month",
  moq: "1 × 20\" FCL Container (18 Tons) or 1 × 40\" FCL Container (26 Tons)",
  payment: "T/T (Telegraphic Transfer) - 50% Deposit, 50% against B/L copy",
  incoterms: "FOB (Tanjung Perak Port, Surabaya, Indonesia) or CIF Worldwide",
  leadTime: "14 – 21 Days after deposit confirmation & packaging approval"
};
