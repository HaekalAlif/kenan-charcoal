/**
 * @typedef {Object} PackagingTier
 * @property {string} id
 * @property {string} number
 * @property {string} title
 * @property {string} subtitle
 * @property {string} description
 * @property {string[]} points
 * @property {string} slotId - Image slot id in src/config/imageSlots.js
 * @property {string} rfqOption - Exact value used by the RFQ packaging select
 */

/** @type {PackagingTier[]} */
export const packagingTiers = [
  {
    id: "full-packaging",
    number: "01",
    title: "FULL PACKAGING",
    subtitle: "OEM / Private Label",
    description:
      "Custom-designed inner box featuring your brand logo and artwork, packed inside heavy-duty master cartons. Ideal for retail distribution.",
    points: [
      "Custom printed inner box (buyer brand)",
      "Heavy-duty export master carton",
      "Retail shelf & export ready",
    ],
    slotId: "packaging-full-oem",
    rfqOption: "Full OEM (Custom Inner Box + Master Carton)",
  },
  {
    id: "bulk-packaging",
    number: "02",
    title: "BULK PACKAGING",
    subtitle: "Plastic-Wrapped Bricks",
    description:
      "Briquettes wrapped securely in protective plastic blocks or bundles, arranged neatly inside sturdy master cartons.",
    points: [
      "Plastic-wrapped briquette bricks",
      "Protective bundle inside master box",
      "Lower unit cost than full OEM",
    ],
    slotId: "packaging-bulk-wrapped",
    rfqOption: "Bulk Packaging (Plastic Bundles in Master Carton)",
  },
  {
    id: "bulk-loose-packaging",
    number: "03",
    title: "BULK LOOSE PACKAGING",
    subtitle: "Direct in Master Carton",
    description:
      "Briquettes neatly stacked directly inside master cartons without individual inner boxes for maximum volume efficiency.",
    points: [
      "No inner box — maximum payload",
      "Neatly arranged loose briquettes",
      "Best for high-volume distributors",
    ],
    slotId: "packaging-bulk-loose",
    rfqOption: "Bulk Loose Packaging (Direct in Master Carton)",
  },
  {
    id: "woven-bag",
    number: "04",
    title: "WOVEN BAG",
    subtitle: "Industrial Bulk Sack",
    description:
      "Durable PP woven bags filled with raw lump charcoal, hardwood, or activated carbon for industrial and bulk shipping.",
    points: [
      "PP woven sack, direct container loading",
      "Ideal for raw lump & industrial carbon",
      "25 kg / 50 kg fill options",
    ],
    slotId: "packaging-woven-bag",
    rfqOption: "Woven Bag (PP Bag for Industrial)",
  },
];
