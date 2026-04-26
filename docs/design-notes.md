# VitaCell — Design notes

## Style: Modern Eco-Brutalism

The page is loud, confident, and unmistakably battery-themed. It borrows from
brutalist web design (thick borders, hard offset shadows, raw type) but pulls
back to keep the experience usable and the eco/tech message clear.

### Palette

| Token         | Hex        | Use                                    |
| ------------- | ---------- | -------------------------------------- |
| `cream`       | `#F8F4E9`  | Primary page background                |
| `cream-soft`  | `#FDFAF1`  | Tile surfaces, subtle contrast         |
| `ink`         | `#0A0A0A`  | Borders, body text, dark sections      |
| `neon`        | `#39FF14`  | Primary accent, CTAs, highlights       |
| `neon-soft`   | `#4ADE80`  | Secondary accent, hover states         |

Neon is used **sparingly** — it's a punctuation mark, not a paint roller. The
rule of thumb: at most one large neon element per fold.

### Typography

- **Display:** `Space Grotesk` (700) via `next/font` — used for headlines, nav,
  badges. Always uppercase, tight tracking on big sizes, wide tracking
  (`0.18em–0.20em`) on small labels.
- **Body:** `Inter` — readable, modest, gets out of the way.

Headlines lean on the `h-display` utility (`uppercase`, `tracking-tight`,
`leading-[0.92]`) so they sit chunky and condensed.

### The brutal tile

The repeated motif is a thick black-bordered card with a hard offset shadow.
It comes in three sizes:

- `brutal-tile` → 4px border + 8px offset shadow (default cards)
- `brutal-tile-sm` → 4px border + 4px offset shadow (buttons, badges)
- `shadow-brutal-lg` → 12px offset (used sparingly for emphasis)

Tiles never have rounded corners. Hovers nudge by `-2px` to telegraph
interactivity without losing the brutalist feel.

### Section rhythm

Sections alternate `bg-cream` and `bg-cream-soft` so the 4px black dividers
read like comic panels. The footer is the **only** dark section — it grounds
the page and makes the neon read as a flash on top of the ink.

### Motion

- **Marquee:** continuous CSS keyframe, no JS.
- **Animated battery:** CSS keyframe (`battery-fill`) that breathes from 10%
  to 92% and back. Pure CSS so it costs nothing.
- **Hover lifts:** 150ms transition on tiles and buttons. No spring physics.

Framer Motion is installed and ready, but we deliberately did not use it on
v1 — the brutalist style is louder when motion is restrained.

### Accessibility

- Color contrast on all text passes WCAG AA on cream and ink backgrounds.
- The marquee is marked `aria-hidden` (decorative).
- Form has a real `<label>` (visually hidden) and an `aria-live` success
  region.
- All interactive elements are real `<a>` / `<button>` so keyboard nav works.
- Smooth-scroll is global via CSS, but it doesn't hijack jumps for users with
  reduced motion (browser default behavior).

### What we kept out

- Glassmorphism, gradients, blurred orbs — all wrong for this style.
- Carousels, sliders, scroll-jacked sections — friction we don't need.
- Heavy hero video — would undermine the "doesn't drain your battery"
  promise.
