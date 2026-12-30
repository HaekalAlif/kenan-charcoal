/**
 * @typedef {Object} ImageSlotMeta
 * @property {string} filename - Target filename inside src/assets/images/
 * @property {string} description - What the photo should show
 * @property {string} recommendedSize - Recommended pixel dimensions
 * @property {string} format - Opaque .webp or transparent .webp/.png cutout
 * @property {boolean} transparent - True when the image needs an alpha channel
 */

/**
 * Any image placed in src/assets/images/ with a matching filename is picked up
 * automatically by Vite, so dropping the real photo into the folder is enough
 * to replace its placeholder. No import edits are required.
 */
const imageModules = import.meta.glob('../assets/images/*.{webp,png,jpg,jpeg,avif}', {
  eager: true,
  import: 'default',
});

const imageUrlsByFilename = Object.fromEntries(
  Object.entries(imageModules).map(([path, url]) => [path.split('/').pop(), url])
);

const FALLBACK_EXTENSIONS = ['webp', 'png', 'avif', 'jpg', 'jpeg'];

/** @type {Record<string, ImageSlotMeta>} */
export const imageSlots = {
  // ---------------------------------------------------------------- Backdrops
  "bg-forest-canopy": {
    filename: "bg-forest-canopy.webp",
    description: "Wide misty Indonesian tropical forest canopy, low-key deep green tones",
    recommendedSize: "2400 × 1400 px",
    format: "Opaque .webp",
    transparent: false,
  },
  "bg-forest-leaves-side": {
    filename: "bg-forest-leaves-side.webp",
    description: "Tropical palm / coconut leaves along one side, fading into dark forest",
    recommendedSize: "1600 × 2000 px",
    format: "Opaque .webp (transparent PNG acceptable)",
    transparent: false,
  },

  // -------------------------------------------------------------------- Hero
  "hero-briquettes-ember": {
    filename: "hero-briquettes-ember.webp",
    description: "Close-up export-grade coconut charcoal briquettes with a subtle ember glow",
    recommendedSize: "1400 × 1100 px",
    format: "Opaque .webp",
    transparent: false,
  },
  "hero-export-detail": {
    filename: "hero-export-detail.webp",
    description: "Export packing detail: master carton beside raw coconut shell material",
    recommendedSize: "1000 × 800 px",
    format: "Opaque .webp",
    transparent: false,
  },

  // ------------------------------------------------------------------- About
  "about-sourcing-facility": {
    filename: "about-sourcing-facility.webp",
    description: "Indonesian charcoal sourcing facility with coconut shells and production partners",
    recommendedSize: "1400 × 1000 px",
    format: "Opaque .webp",
    transparent: false,
  },

  // ------------------------------------------------------ Product slots (7)
  // 01 — Shisha / Hookah
  "shisha-briquettes-stack": {
    filename: "shisha-briquettes-stack.webp",
    description: "Neat stack of cube coconut charcoal briquettes, studio close-up",
    recommendedSize: "1200 × 1200 px",
    format: "Opaque .webp",
    transparent: false,
  },
  "shisha-briquettes-pack": {
    filename: "shisha-briquettes-pack.webp",
    description: "Cube briquettes beside a private-label box or lit hookah session",
    recommendedSize: "1200 × 1200 px",
    format: "Opaque .webp",
    transparent: false,
  },

  // 02 — Raw Coconut Shell Charcoal
  "coconut-shell-lump-pile": {
    filename: "coconut-shell-lump-pile.webp",
    description: "Pile of irregular raw coconut shell charcoal lumps",
    recommendedSize: "1200 × 1200 px",
    format: "Opaque .webp",
    transparent: false,
  },
  "coconut-shell-lump-detail": {
    filename: "coconut-shell-lump-detail.webp",
    description: "Close-up of raw coconut shell charcoal texture held in hand",
    recommendedSize: "1200 × 1200 px",
    format: "Opaque .webp",
    transparent: false,
  },

  // 03 — BBQ Briquette
  "bbq-briquette-shapes": {
    filename: "bbq-briquette-shapes.webp",
    description: "Cube and hexagonal BBQ briquettes arranged side by side",
    recommendedSize: "1200 × 1200 px",
    format: "Opaque .webp",
    transparent: false,
  },
  "bbq-briquette-grill": {
    filename: "bbq-briquette-grill.webp",
    description: "Restaurant grill loaded with glowing BBQ briquettes and white ash",
    recommendedSize: "1200 × 1200 px",
    format: "Opaque .webp",
    transparent: false,
  },

  // 04 — BBQ Sawdust Briquette (portrait frames)
  "sawdust-briquette-hand": {
    filename: "sawdust-briquette-hand.webp",
    description: "Hand holding a long hexagonal hardwood sawdust briquette",
    recommendedSize: "1000 × 1250 px (4:5)",
    format: "Opaque .webp",
    transparent: false,
  },
  "sawdust-briquette-stack": {
    filename: "sawdust-briquette-stack.webp",
    description: "Stacked hexagonal sawdust briquettes showing the hollow core",
    recommendedSize: "1000 × 1250 px (4:5)",
    format: "Opaque .webp",
    transparent: false,
  },

  // 05 — Hardwood Charcoal (collage trio)
  "hardwood-charcoal-hero-cutout": {
    filename: "hardwood-charcoal-hero-cutout.webp",
    description: "Cutout pile of hardwood lump charcoal with transparent background",
    recommendedSize: "1600 × 1200 px",
    format: "Transparent .webp or .png (alpha cutout)",
    transparent: true,
  },
  "hardwood-charcoal-sticks": {
    filename: "hardwood-charcoal-sticks.webp",
    description: "Cylindrical hardwood charcoal sticks / logs",
    recommendedSize: "800 × 800 px",
    format: "Opaque .webp",
    transparent: false,
  },
  "hardwood-charcoal-crushed": {
    filename: "hardwood-charcoal-crushed.webp",
    description: "Crushed black hardwood charcoal texture close-up",
    recommendedSize: "800 × 800 px",
    format: "Opaque .webp",
    transparent: false,
  },

  // 06 — Activated Carbon
  "activated-carbon-granules": {
    filename: "activated-carbon-granules.webp",
    description: "Macro shot of black granular coconut shell activated carbon",
    recommendedSize: "1200 × 1200 px",
    format: "Opaque .webp",
    transparent: false,
  },
  "activated-carbon-bags": {
    filename: "activated-carbon-bags.webp",
    description: "25 kg PP bags of activated carbon ready for container loading",
    recommendedSize: "1200 × 1200 px",
    format: "Opaque .webp",
    transparent: false,
  },

  // 07 — Fresh Coconut (focal cutout)
  "fresh-coconut-hero-cutout": {
    filename: "fresh-coconut-hero-cutout.webp",
    description: "Cutout pile of mature brown coconuts with transparent background",
    recommendedSize: "1600 × 1000 px",
    format: "Transparent .webp or .png (alpha cutout)",
    transparent: true,
  },
  "fresh-coconut-detail": {
    filename: "fresh-coconut-detail.webp",
    description: "Optional: cross-section / young coconut detail for beverage use",
    recommendedSize: "1200 × 800 px",
    format: "Opaque .webp",
    transparent: false,
  },

  // --------------------------------------------------------------- Packaging
  "packaging-full-oem": {
    filename: "packaging-full-oem.webp",
    description: "Master box + custom printed inner box mockup on studio white",
    recommendedSize: "1000 × 1000 px",
    format: "Opaque .webp on #F8F8F5 studio white",
    transparent: false,
  },
  "packaging-bulk-wrapped": {
    filename: "packaging-bulk-wrapped.webp",
    description: "Plastic-wrapped briquette brick inside a master box on studio white",
    recommendedSize: "1000 × 1000 px",
    format: "Opaque .webp on #F8F8F5 studio white",
    transparent: false,
  },
  "packaging-bulk-loose": {
    filename: "packaging-bulk-loose.webp",
    description: "Loose briquettes neatly arranged inside an open master box on studio white",
    recommendedSize: "1000 × 1000 px",
    format: "Opaque .webp on #F8F8F5 studio white",
    transparent: false,
  },
  "packaging-woven-bag": {
    filename: "packaging-woven-bag.webp",
    description: "Bulk PP woven sack filled with charcoal on studio white",
    recommendedSize: "1000 × 1000 px",
    format: "Opaque .webp on #F8F8F5 studio white",
    transparent: false,
  },
};

/**
 * Resolve slot metadata by id with a safe fallback.
 * @param {string} slotId
 * @returns {ImageSlotMeta}
 */
export function getImageSlot(slotId) {
  return (
    imageSlots[slotId] || {
      filename: `${slotId}.webp`,
      description: "Product photography slot",
      recommendedSize: "1200 × 1200 px",
      format: "Opaque .webp",
      transparent: false,
    }
  );
}

/**
 * Resolve an imported asset URL for a slot or a concrete filename, if the file
 * already exists in src/assets/images/.
 * @param {{ slotId?: string, filename?: string }} [options]
 * @returns {string}
 */
export function getSlotSrc({ slotId, filename } = {}) {
  const meta = slotId ? imageSlots[slotId] : null;
  const target = filename || meta?.filename;
  if (!target) return "";

  if (imageUrlsByFilename[target]) {
    return imageUrlsByFilename[target];
  }

  // Allow a slot documented as .webp (for example a transparent cutout) to be
  // supplied as .png or another supported format with the same base name.
  const stem = target.replace(/\.[^.]+$/, '');
  const matchedExtension = FALLBACK_EXTENSIONS.find(
    (extension) => imageUrlsByFilename[`${stem}.${extension}`],
  );

  return matchedExtension ? imageUrlsByFilename[`${stem}.${matchedExtension}`] : "";
}
