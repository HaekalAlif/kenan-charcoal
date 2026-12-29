# Kenan Charcoal Indonesia (KCI) — Agent Guidelines & Architecture Rules

## 1. Project Identity & Scope
- **Project:** B2B Export Company Profile, Digital Technical Catalog, and Smart RFQ Lead-Generation Web App for **Kenan Charcoal Indonesia (KCI)** / **PT Kenan Mandiri International**.
- **Scope:** B2B export catalog, technical specifications, packaging options, 9-step QC process, and export trade terms. **NO** retail e-commerce cart, checkout, payment gateway, or internal ERP.
- **Language:** UI copy in **B2B Export English**. Code, comments, file names, commit messages in English.

---

## 2. Tech Stack & Commands
- **Framework:** React + Vite (JavaScript `.jsx`, ES2023+). Use **JSDoc** for data structures and helper parameters.
- **Styling:** Tailwind CSS (follow `design.md` for Forest Green `#0D1F17`, Parchment Cream `#F2EFE9`, Bronze `#C5A059`, Ember `#E85D26`, and `tabular-nums` for specs).
- **Scripts (from actual package.json or standard Vite setup):**
  - `npm run dev` — start development server
  - `npm run build` — build production bundle
  - `npm run lint` — run linter

---

## 3. Directory & Data Architecture
- **Single Source of Truth (`src/data/`):** All products (7 lines), 9-step QC process, 4 packaging tiers, and trade terms must reside in `src/data/` with JSDoc typing. **Never hardcode product specs in JSX.**
- **Critical Data Constraints:**
  - Coconut Shell Activated Carbon Iodine Value must be **`1210.55 mg/g`** (never `210.55 mg/g`).
  - Supply capacity: `100 Tons/Month`. MOQ: `1 × 20" FCL (18 Tons)` or `1 × 40" FCL (26 Tons)`.
  - Payment: T/T. Incoterms: FOB (Surabaya) & CIF.
- **Config (`src/config/siteConfig.js`):** Centralized contact info (Email: `kenancharcoalindonesia@gmail.com`, Instagram: `@kenancharcoalindonesia`, WhatsApp Business number).

---

## 4. Coding & Architecture Best Practices
- **Clean Architecture:** Strict separation across `src/config/`, `src/data/`, `src/utils/`, `src/hooks/`, `src/components/`, `src/sections/`. Keep components modular (Single Responsibility).
- **Performance & Core Web Vitals:** Mobile-first design, WebP/SVG assets, explicit `aspect-ratio`/dimensions to prevent CLS, `loading="lazy"` for below-the-fold images, keep bundle lean.
- **Accessibility (WCAG 2.1 AA):** Semantic HTML (`header`, `nav`, `main`, `section`, `footer`, one `h1`), keyboard navigation (Escape to close modals, focus rings, `aria-label` on icon buttons), high contrast ratio.
- **SEO & Social Share:** Metadata in `index.html` (Open Graph, Twitter Card, canonical URL, descriptive title).
- **Security & Defensive Coding:** `rel="noopener noreferrer"` on all `target="_blank"` links, `encodeURIComponent` for WhatsApp (`wa.me`) and Mailto URLs, strict input validation, no `dangerouslySetInnerHTML`.

---

## 5. Design Discipline & Anti-AI-Slop
- Read `design.md` before touching UI code.
- **Forbidden:** Generic SaaS AI slop (purple-blue gradients, identical 3-column cards with generic round icons, marketing fluff without specs).
- **Required:** Industrial Export Editorial look, high-contrast dark forest green (`#0D1F17`), parchment cream (`#F2EFE9`), bronze accents (`#C5A059`), and `tabular-nums` for technical numbers (HS Code, ash content, fixed carbon, moisture, dimensions).

---

## 6. Execution Workflow & Git Protocol
- **Workflow:** Read context (`AGENTS.md` + `design.md`) → Plan → Implement minimally → Verify (`npm run lint` && `npm run build`).
- **Git Protocol:** Never commit directly to `main`. Use feature branches (`feat/`, `fix/`, `style/`, `refactor/`, `docs/`, `chore/`). Use atomic commits with **Conventional Commits** (`<type>(<scope>): <summary>`).

---

## 7. Skill & Pre-Coding Discipline
- **Local Skills Path:** `.opencode/skills/`
- **Anti-AI-Slop Gate:** Before creating or changing UI/JSX/CSS:
  1. ALWAYS read `design.md` and `AGENTS.md`.
  2. Apply guidelines from `frontend-design` and `ui-ux-pro-max` (located in `.opencode/skills/`).
  3. NEVER use generic SaaS AI slop (purple gradients, bubbly UI, fluff text).
  4. Use `tabular-nums` for all technical data.
- **Think Before Coding Gate:** For new features or changes to > 2 files:
  1. **Brainstorming:** Map ambiguities and edge cases (use `.opencode/skills/brainstorming/SKILL.md`).
  2. **Writing Plans:** Create a short plan in the chat (use `.opencode/skills/writing-plans/SKILL.md`).
  3. **User Approval:** STOP and wait for user confirmation before implementation.
  4. **Execution:** Follow the plan (use `.opencode/skills/executing-plans/SKILL.md`).
  5. **Verification:** Run `npm run build` and `npm run lint` (use `.opencode/skills/verification-before-completion/SKILL.md`) before claiming success.
