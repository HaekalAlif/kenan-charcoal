/**
 * @typedef {Object} ProcessStep
 * @property {number} step
 * @property {string} title
 * @property {string} description
 * @property {boolean} [critical]
 * @property {string[]} [labTests]
 */

/** @type {ProcessStep[]} */
export const processSteps = [
  {
    step: 1,
    title: "Raw Material Selection",
    description:
      "Rigorous sorting of mature Indonesian coconut shells and selected hardwoods to ensure high carbon density and minimal impurities.",
  },
  {
    step: 2,
    title: "Carbonization",
    description:
      "Controlled traditional and modern kiln pyrolysis ensuring complete carbonization without raw wood residues.",
  },
  {
    step: 3,
    title: "Crushing & Sieving",
    description:
      "Milling charcoal into precise particle sizes and screening out dust to prepare homogeneous charcoal powder.",
  },
  {
    step: 4,
    title: "Mixing with Natural Binder",
    description:
      "Blending charcoal powder with 100% natural food-grade tapioca binder and purified water for optimal binding.",
  },
  {
    step: 5,
    title: "Briquetting & Molding",
    description:
      "High-pressure mechanical extrusion and hydraulic molding into 25mm, 26mm, 27mm cubes or hexagonal profiles.",
  },
  {
    step: 6,
    title: "Drying & Curing",
    description:
      "Careful thermal drying process reducing moisture content below strict export threshold (< 6%).",
  },
  {
    step: 7,
    title: "Quality Control & Inspection",
    description:
      "Laboratory testing for moisture, ash content, fixed carbon, drop test, and ignition performance.",
    critical: true,
    labTests: [
      "Moisture content",
      "Ash content",
      "Fixed carbon",
      "Volatile matter",
      "Caloric value",
      "Burning performance",
    ],
  },
  {
    step: 8,
    title: "Packaging & Customization",
    description:
      "Packing into inner boxes and master cartons with buyer's private label (OEM) or standard branding.",
  },
  {
    step: 9,
    title: "Storage & Export Preparation",
    description:
      "Safe warehouse storage and container loading (20\" / 40\" FCL) with fumigation and phytosanitary certification.",
  },
];
