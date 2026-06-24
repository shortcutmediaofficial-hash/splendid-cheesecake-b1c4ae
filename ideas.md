# Shortcut Media — Design Brainstorm

## Three Stylistic Approaches

### 1. Noir Cinematic
**Very Brief Intro:** A dark, editorial aesthetic inspired by film noir and luxury cinema — pure black backgrounds, gold accents, dramatic typography with Playfair Display serif, and minimal ornamentation that lets the content breathe like movie credits.
**Probability:** 0.08

### 2. Brutalist Motion
**Very Brief Intro:** Raw, high-contrast design with oversized type, aggressive grid layouts, and stark black/white with a single accent color — designed to feel like a director's cut reel.
**Probability:** 0.04

### 3. Soft Editorial
**Very Brief Intro:** Warm cream backgrounds with muted gold tones, elegant serif typography, and generous whitespace — more magazine editorial than cinema, softer and more approachable.
**Probability:** 0.03

---

## Selected Approach: Noir Cinematic

### Design Movement
Luxury minimalism meets film noir — the aesthetic of high-end cinema title sequences (Saul Bass meets modern luxury branding). Every element exists with purpose; nothing decorative without function.

### Core Principles
1. **Cinematic Restraint** — Black canvas with surgical gold accents; never more than 2 colors competing for attention
2. **Typographic Hierarchy** — Playfair Display for headlines creates gravitas; Inter for body maintains readability
3. **Negative Space as Statement** — Generous breathing room signals premium positioning
4. **Subtle Luminosity** — Radial gold glows and border accents create depth without overwhelming

### Color Philosophy
- **Pure Black (#000000)** — The canvas, representing the void before the projector turns on
- **Gold (#C9A84C / #E8C87A)** — The accent of prestige, used sparingly for maximum impact
- **Off-White (#F5F5F0)** — Warm white for text, avoiding harsh pure white
- **Surface Dark (#0A0A0A, #111111)** — Subtle elevation layers within the darkness
- **Muted (#6B7280)** — For secondary information that shouldn't compete

### Layout Paradigm
Full-width sections with constrained inner content (max 1100px). Vertical rhythm driven by generous padding (100px sections). Grid-based portfolio with 9:16 aspect ratio cards mimicking phone screens. No sidebar — pure vertical scroll narrative.

### Signature Elements
1. **Gold radial glow** — Subtle background luminosity behind key sections (hero, CTA)
2. **Film-strip portfolio grid** — 2px gap between cards, hover reveals gold border frame
3. **Oversized step numbers** — Large, ghosted numerals (01, 02, 03, 04) as watermarks behind process steps

### Interaction Philosophy
Minimal but intentional. Hover states reveal gold borders and play buttons. Buttons lift slightly on hover. No gratuitous animations — every motion serves to guide attention.

### Animation
- Button hover: translateY(-1px) with 200ms ease-out
- Portfolio cards: gold border appears on hover with 300ms transition
- Play button: opacity fade-in on card hover
- Scroll behavior: smooth native scroll
- Respect prefers-reduced-motion

### Typography System
- **Headlines:** Playfair Display (serif) — 700 weight, italic for emphasis words
- **Body:** Inter (sans-serif) — 300/400/500/600 weights
- **Eyebrows/Labels:** Inter — 0.75rem, 600 weight, 0.2em letter-spacing, uppercase
- **Scale:** clamp() for responsive sizing (2.8rem to 5.5rem hero, 1.8rem to 3rem sections)

### Brand Essence
Shortcut Media produces cinematic 15-second promo videos for local businesses who want to stop the scroll — premium quality, fast delivery, no complexity.
**Personality:** Cinematic, Confident, Effortless

### Brand Voice
Headlines are declarative and bold. CTAs are direct without being pushy. Microcopy is minimal and precise.
- Example headline: "Your brand deserves a *cinematic* first impression"
- Example CTA: "Get Your Video"

### Wordmark & Logo
"Shortcut" in Playfair Display with a gold period separator before "Media" — the gold dot is the brand mark, representing the single frame that starts a film.

### Signature Brand Color
**Gold (#C9A84C)** — A warm, muted gold that evokes film awards, luxury cinema, and prestige without being garish or overly bright.
