# KCI Image Slots

All product, packaging, hero, and forest-backdrop photos live in this folder.
The website ships with designed placeholders that show the slot id, target
filename, recommended size, and format. **You do not need to edit code to add
photos:** save each file in this folder using the exact filename below. Vite
picks it up automatically through `import.meta.glob` in
`src/config/imageSlots.js`, and `ImagePlaceholder.jsx` / `ForestBackdrop.jsx`
switch from the placeholder to the real image.

- **Opaque images:** export as progressive `.webp` (quality ~80–85).
- **Cutout images:** export with a real alpha channel as `.webp` or `.png`.
  These are rendered with `object-contain` and no background box so they float
  over the forest backdrop.
- **Filename matching:** save the file using the base name in the tables below
  (for example `fresh-coconut-hero-cutout.png` or `fresh-coconut-hero-cutout.webp`).
  Supported extensions are `.webp`, `.png`, `.avif`, `.jpg`, `.jpeg`; if the
  exact extension is not found, the same base name in any supported format is
  picked up automatically.
- **Studio mockups:** keep the background clean studio white (`#F8F8F5`), as
  they are placed inside the white Packaging frames.
- **Forest backdrops (optional):** the listed filenames are also picked up
  automatically. To set one explicitly instead, import it in
  `src/config/siteConfig.js` and assign the imported URL to the matching
  `backgrounds` entry (`src` field) for `"bg-forest-canopy"` or
  `"bg-forest-leaves-side"`.

## Forest Backdrops

| Slot ID | Filename | Used In | Recommended Size | Format |
| :--- | :--- | :--- | :--- | :--- |
| `bg-forest-canopy` | `bg-forest-canopy.webp` | Hero, About, catalog bands, Packaging, Trade Terms (subtle overlay) | 2400 × 1400 px | Opaque `.webp` — misty Indonesian tropical forest canopy, low-key deep green |
| `bg-forest-leaves-side` | `bg-forest-leaves-side.webp` | Hardwood Charcoal `left-canopy`, RFQ, Footer closing | 1600 × 2000 px | Opaque `.webp` — tropical palm / coconut leaves along one side, fading into dark forest |

## Hero

| Slot ID | Filename | Used In | Recommended Size | Format |
| :--- | :--- | :--- | :--- | :--- |
| `hero-briquettes-ember` | `hero-briquettes-ember.webp` | Hero main frame | 1400 × 1100 px | Opaque `.webp` — close-up export-grade coconut charcoal briquettes with subtle ember glow |
| `hero-export-detail` | `hero-export-detail.webp` | Hero secondary frame | 1000 × 800 px | Opaque `.webp` — export packing detail: master carton beside raw coconut shell material |

## About

| Slot ID | Filename | Used In | Recommended Size | Format |
| :--- | :--- | :--- | :--- | :--- |
| `about-sourcing-facility` | `about-sourcing-facility.webp` | About section frame | 1400 × 1000 px | Opaque `.webp` — Indonesian charcoal sourcing facility with coconut shells and production partners |

## Product Catalog Bands (7 lines)

### 01 — Coconut Charcoal Briquette Shisha (`pair-frames`)

| Slot ID | Filename | Recommended Size | Format |
| :--- | :--- | :--- | :--- |
| `shisha-briquettes-stack` | `shisha-briquettes-stack.webp` | 1200 × 1200 px | Opaque `.webp` — neat stack of cube coconut charcoal briquettes |
| `shisha-briquettes-pack` | `shisha-briquettes-pack.webp` | 1200 × 1200 px | Opaque `.webp` — cube briquettes with private-label box or lit hookah session |

### 02 — Coconut Shell Charcoal Raw Lump (`pair-frames`)

| Slot ID | Filename | Recommended Size | Format |
| :--- | :--- | :--- | :--- |
| `coconut-shell-lump-pile` | `coconut-shell-lump-pile.webp` | 1200 × 1200 px | Opaque `.webp` — pile of irregular raw coconut shell charcoal lumps |
| `coconut-shell-lump-detail` | `coconut-shell-lump-detail.webp` | 1200 × 1200 px | Opaque `.webp` — close-up of raw coconut shell charcoal texture |

### 03 — Barbeque (BBQ) Briquette (`pair-frames`)

| Slot ID | Filename | Recommended Size | Format |
| :--- | :--- | :--- | :--- |
| `bbq-briquette-shapes` | `bbq-briquette-shapes.webp` | 1200 × 1200 px | Opaque `.webp` — cube and hexagonal BBQ briquettes side by side |
| `bbq-briquette-grill` | `bbq-briquette-grill.webp` | 1200 × 1200 px | Opaque `.webp` — restaurant grill loaded with glowing BBQ briquettes |

### 04 — Barbeque Sawdust Briquette (`pair-frames`, portrait 4:5)

| Slot ID | Filename | Recommended Size | Format |
| :--- | :--- | :--- | :--- |
| `sawdust-briquette-hand` | `sawdust-briquette-hand.webp` | 1000 × 1250 px (4:5) | Opaque `.webp` — hand holding a long hexagonal hardwood sawdust briquette |
| `sawdust-briquette-stack` | `sawdust-briquette-stack.webp` | 1000 × 1250 px (4:5) | Opaque `.webp` — stacked hexagonal sawdust briquettes showing the hollow core |

### 05 — Hardwood Charcoal (`collage-trio`)

| Slot ID | Filename | Used In | Recommended Size | Format |
| :--- | :--- | :--- | :--- | :--- |
| `hardwood-charcoal-hero-cutout` | `hardwood-charcoal-hero-cutout.webp` | Large hero cutout | 1600 × 1200 px | **Transparent cutout** `.webp` or `.png` (alpha channel) — cutout pile of hardwood lump charcoal |
| `hardwood-charcoal-sticks` | `hardwood-charcoal-sticks.webp` | Left inset frame | 800 × 800 px | Opaque `.webp` — cylindrical hardwood charcoal sticks / logs |
| `hardwood-charcoal-crushed` | `hardwood-charcoal-crushed.webp` | Right inset frame | 800 × 800 px | Opaque `.webp` — crushed black hardwood charcoal texture close-up |

### 06 — Coconut Shell Activated Carbon (`pair-frames`)

| Slot ID | Filename | Recommended Size | Format |
| :--- | :--- | :--- | :--- |
| `activated-carbon-granules` | `activated-carbon-granules.webp` | 1200 × 1200 px | Opaque `.webp` — macro shot of black granular coconut shell activated carbon |
| `activated-carbon-bags` | `activated-carbon-bags.webp` | 1200 × 1200 px | Opaque `.webp` — 25 kg PP bags of activated carbon ready for container loading |

### 07 — Fresh Coconut (`single-focal-variants`)

| Slot ID | Filename | Used In | Recommended Size | Format |
| :--- | :--- | :--- | :--- | :--- |
| `fresh-coconut-hero-cutout` | `fresh-coconut-hero-cutout.webp` | Wide focal cutout | 1600 × 1000 px | **Transparent cutout** `.webp` or `.png` (alpha channel) — cutout pile of mature brown coconuts |
| `fresh-coconut-detail` | `fresh-coconut-detail.webp` | Optional detail photo (documented slot, not required for the main band) | 1200 × 800 px | Opaque `.webp` — cross-section / young coconut detail |

## Packaging Mockups (studio white `#F8F8F5`)

| Slot ID | Filename | Packaging Tier | Recommended Size | Format |
| :--- | :--- | :--- | :--- | :--- |
| `packaging-full-oem` | `packaging-full-oem.webp` | Full Packaging (OEM / Private Label) | 1000 × 1000 px | Opaque `.webp` on `#F8F8F5` studio white — master box + custom printed inner box |
| `packaging-bulk-wrapped` | `packaging-bulk-wrapped.webp` | Bulk Packaging | 1000 × 1000 px | Opaque `.webp` on `#F8F8F5` studio white — plastic-wrapped briquette brick + master box |
| `packaging-bulk-loose` | `packaging-bulk-loose.webp` | Bulk Loose Packaging | 1000 × 1000 px | Opaque `.webp` on `#F8F8F5` studio white — loose briquettes arranged inside open master box |
| `packaging-woven-bag` | `packaging-woven-bag.webp` | Woven Bag | 1000 × 1000 px | Opaque `.webp` on `#F8F8F5` studio white — filled PP woven bulk sack |

## Brand Mark

The **KCI** monogram with the coconut-shell slice inside the letter **C** is
rendered inline as an SVG component (`src/components/ui/KciMonogram.jsx`), so
no image file is needed.
