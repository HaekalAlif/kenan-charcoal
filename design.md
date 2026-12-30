# Kenan Charcoal Indonesia (KCI) — Design System & Visual Identity

## 1. Core Visual Concept: "Tropical Forest Export Catalog"
The website is a living version of the printed KCI export catalog: calm, organic, credible, and specification-led. The atmosphere is an Indonesian tropical forest at dusk — deep layered greens, clean white editorial surfaces, crisp condensed headlines, and technical monospaced figures.

- **Primary Goal:** Instant trust for international B2B buyers (importers, distributors, shisha/BBQ brands, filtration procurement teams).
- **Atmosphere:** Deep tropical forest greens, clean white studio surfaces, restrained warm hairlines, natural ember glow used only behind glowing charcoal imagery.
- **Layout:** Full-width catalog showcase bands that closely mirror the original PDF pages (2-up frames, 3-photo collage, single focal cutout with variants).

---

## 2. Color Palette & Proportion
Target composition across the page: **~65% Deep Forest Green, ~30% Clean White / Off-White, ~5% Warm Frame Lines & Natural Ember Accent**.

| Token | CSS Variable | Value | Usage |
| :--- | :--- | :--- | :--- |
| Forest Deep | `--bg-forest-deep` | `#06150E` | Deepest canvas — cover/hero, navbar, closing/footer |
| Forest | `--bg-forest` | `#0B2217` | Primary rich forest green — catalog showcase bands |
| Forest Canopy | `--bg-forest-canopy` | `rgba(18, 51, 36, 0.72)` | Depth layer — spec panels, form panel, translucent overlay |
| Studio White | `--bg-studio-white` | `#F8F8F5` | Clean white mockup frames for Packaging and About light cards |
| Studio Light | `--bg-studio-light` | `#F6F7F4` | Full contrast light band for the 9-Stage Process section |
| Pure White | `--text-white` | `#FFFFFF` | Display headings, logo, primary CTA background, key figures |
| Off-White | `--text-offwhite` | `#F1EFE9` | Body copy and spec lists on dark surfaces |
| Soft Sage | `--text-soft-sage` | `#C4D0C7` | Secondary text / eyebrows on forest backgrounds |
| Forest Ink | `--text-forest-ink` | `#0D2017` | Text on white/studio surfaces and on white primary buttons |
| Frame Hairline | `--accent-frame` | `rgba(208, 192, 148, 0.45)` | 1px rounded photo borders and hairline rules ONLY |
| Frame Strong | `--accent-frame-strong` | `#C9B277` | Active tab indicator, tiny icons, small accent labels |
| Natural Ember | `--accent-ember` | `#E85525` | Very subtle ember glow behind burning charcoal photos only |

### Button Rules
- **Primary CTA:** Pure white background (`#FFFFFF`), Forest Deep text (`#06150E`), hover `#EAE6DC`.
- **Secondary CTA:** Transparent with thin white border (`border-white/40`), white text.
- **On light bands:** Forest Deep background with white text, or outline in Forest Ink.
- **Forbidden:** Gold/bronze filled blocks for large buttons or cards; purple/blue gradients; neon glows.

---

## 3. Typography
- **Display / Product Titles:** `Barlow Condensed` (600–800), uppercase, tight leading — mirrors the condensed catalog titles.
- **Body / UI:** `Inter`, regular/medium.
- **Technical Specs:** `JetBrains Mono` with `tabular-nums` for every numeric value (ash content, fixed carbon, moisture, iodine value, HS Code, MOQ, container tonnage, dimensions).
- **Copywriting:** Concise B2B Export English, specification-first, no fluff.

---

## 4. Catalog Showcase Layout Patterns (PDF-faithful)
Each product is rendered inline as a full-width **Catalog Showcase Band** using one of three verified photo patterns:

1. **`pair-frames`** — Shisha, Raw Coconut Shell, BBQ Briquette, BBQ Sawdust, Activated Carbon: two rounded-2xl frames side-by-side with a 1px warm hairline border (`--accent-frame`). Sawdust uses portrait/square ratio for the long hexagonal stick photos.
2. **`collage-trio`** — Hardwood Charcoal: strong `left-canopy` forest backdrop; large transparent cutout hero frame on top, with two smaller inset frames below (left one over a solid forest panel).
3. **`single-focal-variants`** — Fresh Coconut: one wide cutout focal image crossed by a thin horizontal hairline, followed by three numbered variant columns separated by vertical hairlines.

Each band ends with the micro strip: `100% NATURAL · PREMIUM QUALITY · ECO-FRIENDLY · EXPORT STANDARD`.

---

## 5. Section Rhythm (Top to Bottom)
- **Hero:** Forest Deep + `ForestBackdrop` (hero) + white display headline + white primary CTA + 4 trust anchors.
- **About:** Forest Deep + subtle forest backdrop + large white KCI monogram next to `WHO WE ARE`, 3 outline trust badges, hairline divider, 4 pillars, big quote `"Your Needs. Our Flexibility. Our Partnership."`.
- **Catalog:** Forest + product index (01–07) + category filters + Deck View (default) / Compact Grid View.
- **Packaging:** Forest + Studio White mockup frames on dark section (2×2 large cards), `Select for Inquiry` prefills RFQ.
- **Process:** Studio Light (`#F6F7F4`) with Forest Ink text and hairline grid; step `07 Quality Control & Inspection` inverted to Forest Deep.
- **Trade Terms & RFQ:** Forest Deep + closing backdrop; white primary buttons, hairline dividers.
- **Footer / Closing:** `THANK YOU FOR YOUR INTEREST`, `"Let's build a long-term partnership."`, contact details and Tanjung Perak loading port.

---

## 6. Logo & Branding
- **Monogram:** Geometric **KCI** in pure white on forest backgrounds.
- **Detail:** A coconut shell slice motif integrated into the letter **C**.
- **Use:** White on forest, Forest Ink on studio white.

---

## 7. Forest Textures & Backdrop
- `ForestBackdrop` renders layered tropical canopy/leaf vector silhouettes with soft blur, radial forest gradients, a dark vignette and very fine grain when no photo is supplied.
- When real photos are added (`bg-forest-canopy.webp`, `bg-forest-leaves-side.webp`), they are displayed beneath dark gradient overlays to preserve WCAG AA text contrast.
- Image slots document their target filename, pixel size, and opaque `.webp` vs transparent cutout format in `src/assets/images/README.md`.

---

## 8. Anti-AI-Slop & Forbidden Styles
- **NO** purple/blue gradients, neon glows, or generic Saas hero blobs.
- **NO** 3-column feature grids with identical round colorful icons.
- **NO** excessive gold/bronze filled cards or buttons.
- **NO** marketing fluff without technical specifications.
- **NO** handshake stock photos — prefer product close-ups, factory floors, container loading.
