---
name: Warm Fusion
by: Design Maven Studio
intensities: [full, subtle]
default_intensity: full
colors:
  full:
    ground: "#F9F6F0"
    surface: "#FFFFFF"
    ink: "#001F51"
    ink-2: "#27456D"
    muted: "#5E5646"
    terra: "#FB5707"
    green: "#1BC67F"
    gold: "#FFCB66"
    blue: "#3B86FE"
    danger: "#E11D48"
  subtle-light:
    paper: "#F4F3EF"
    raised: "#FFFFFF"
    sunk: "#ECEAE4"
    hairline: "#DDDAD2"
    edge: "#141414"
    ink: "#141414"
    ink-2: "#57544E"
    faint: "#6A665E"
    accent: "#FB5707"
    accent-text: "#B83B00"
    accent-display: "#D94600"
    accent-tint: "#FCE4D6"
    band: "#121212"
  subtle-dark:
    paper: "#151515"
    raised: "#1C1C1C"
    sunk: "#1F1F1F"
    hairline: "#2A2A2A"
    edge: "#000000"
    ink: "#F2F0EA"
    ink-2: "#A7A39B"
    faint: "#908C84"
    accent: "#FB5707"
    accent-text: "#FF7A33"
    accent-tint: "#3A1A08"
typography:
  full:
    display: { family: "Bricolage Grotesque", weight: 800, tracking: "-0.025em" }
    body: { family: "Instrument Sans", weight: 400, size: "15.5px" }
    mono: { family: "Space Mono", weight: 700, size: "11px", tracking: "0.08em" }
  subtle:
    display: { family: "Space Grotesk", weight: 500, tracking: "-0.03em" }
    body: { family: "Geist", weight: "400/500", size: "15-16px" }
    label: { family: "Geist Mono", size: "10-11px", case: upper, tracking: "0.12em", color: faint }
    accent: { family: "Doto", use: "one word or one stat, orange" }
---

# Warm Fusion · DESIGN.md

## Brand & Style
Warm Fusion fuses neo-brutalist tactile physics (ink borders, hard offset shadows, physical press) with Swiss typographic warmth (warm grounds, rounded corners, humane type). It ships at two intensities from one set of components:

- **Full** (default): rich multi-colour brand, 2.5px ink borders, hard shadows on most components, bold display type.
- **Subtle**: the same system at a lower volume. One orange accent on neutral paper, hairline rows, hard edges only where they matter.

Set the intensity with `<html data-wf-intensity="full|subtle">`. Tokens live in `tokens.css`; Subtle is a token layer at the end of that file.

## Colors (Full)
Warm cream ground, white surfaces, deep navy ink and border, terra orange for primary actions, with green, gold and blue as supporting brand colours. In dark mode, borders soften to luminous alpha lines.

## Typography (Full)
Bricolage Grotesque 800 for display, Instrument Sans for body, Space Mono uppercase for badges and labels.

## Layout & Spacing (Full)
Cards on a cream ground, 16–22px radii, pill buttons and chips, generous padding, mobile bottom-sheet dialogs at 680px and below.

## Elevation & Depth (Full)
Hard offset shadows only (5px default, 3px small, 8px large), never blurred. Buttons lift on hover and press 2px on click.

## Shapes & Components (Full)
Buttons, badges, cards, dialogs, toasts and inputs as documented in SKILL.md. Phosphor Icons, bold weight. Dropdowns use a custom chevron inset from the right edge.

## Intensity: Warm Fusion Subtle

Subtle is the same Warm Fusion system at a lower volume: the same brand colour (orange by default), the same warmth and the same tactile hard edges, used quietly. It is not a separate theme and not a cut-down copy. It is a token layer on top of Full.

### When to choose it
- Choose **Subtle** for portfolios, consulting, finance, B2B products, documentation, and anything that should look calm and professional.
- Choose **Full** (the default) for learning products, launches, campaigns and playful brands.
- If the user says "Warm Fusion Subtle", use Subtle. If they just say "Warm Fusion", use Full.

### How to turn it on
- CSS: load `tokens.css`, then set `<html data-wf-intensity="subtle">`. Light and dark both work (`.dark` or `data-theme="dark"`).
- Tailwind: `presets: [require("./tailwind.preset.js").subtle]`. The `subtle:` and `full:` variants respond to the attribute.
- Never fork components for Subtle. Every component reads tokens; Subtle only changes token values.

### Colour: neutral paper, one orange accent
| Token | Light | Dark | Use |
| :--- | :--- | :--- | :--- |
| `--wf-ground` (paper) | `#F4F3EF` | `#151515` | Page sheet |
| `--wf-surface` (raised) | `#FFFFFF` | `#1C1C1C` | Inputs, panels |
| `--wf-ground-2` (sunk) | `#ECEAE4` | `#1F1F1F` | Wells, code, quiet chips |
| `--wf-hairline` | `#DDDAD2` | `#2A2A2A` | All inner borders and row rules |
| `--wf-edge` | `#141414` | `#000000` | The one hard edge (sheet, dialog, nav, primary button) |
| `--wf-ink` | `#141414` | `#F2F0EA` | Text |
| `--wf-ink-2` | `#57544E` | `#A7A39B` | Secondary text |
| `--wf-muted` (faint labels) | `#6A665E` | `#908C84` | Mono labels, captions |
| `--wf-terra` | `#FB5707` | `#FB5707` | Orange **fills only** |
| `--wf-terra-text` | `#B83B00` | `#FF7A33` | Small orange text |
| `--wf-terra-display` | `#D94600` | `#FF7A33` | Large orange text (Doto accent) |
| `--wf-terra-tint` | `#FCE4D6` | `#3A1A08` | Highlighted cells |
| `--wf-forest` (emphasis band) | `#121212` | `#0D0D0D` | Dark bands |

Rules:
1. **One accent colour only.** Drop the multi-colour brand balance: no green, gold or blue as brand colour. Green and red appear only to mean success and error.
2. **Orange fills only small things:** small squares and markers, the active-nav notch, and the primary button's hover shadow. Never a large orange fill, never an orange button.
3. Orange text uses `--wf-terra-text` (small) or `--wf-terra-display` (24px and larger only).

### Type
- Headings: **Space Grotesk 500**, letter-spacing −0.03em.
- Body: **Geist 400/500**, 15–16px.
- Labels: **Geist Mono** 10–11px, uppercase, tracking 0.12em, in `--wf-muted`.
- Accent: **Doto** (dot-matrix) for one word or one stat number at most, in orange.
- Fewer weights and less contrast between sizes than Full. No 800 weights.

### Shape and layout
- One content **sheet**: 1.5px near-black edge, 6px radius, 6px hard offset shadow, sitting on a grainy orange ground.
- Dialogs: 8px radius, same edge and 6px shadow. Floating nav: 4px radius, 4px shadow, an orange notch on the active item.
- Content sits in **ruled rows** with **numbered gutters** (76px desktop, 34px phone): 1px hairlines between rows, dashed dividers inside lists.
- Buttons are **flat ink blocks** (2px radius). On hover they lift 2px with a 4px **orange** offset shadow.
- Hard shadows appear on the sheet, dialogs, the nav and the primary button only. Everything else (cards, tags, inputs, toasts, secondary buttons) is flat with hairlines.

### Texture and gradients
- Behind the sheet: an orange ground with SVG fractal-noise grain at about 0.3 opacity, multiply blend.
- One slow radial **flare** (orange, peach and red blobs) only at the very bottom of a page or footer, masked to fade in.
- **No gradients on components.**

### Motion
- Springs: stiffness 420 / damping 36 for UI, 260 / 30 for page transitions (CSS approximation: `--wf-spring-ui`, `--wf-spring-page`).
- Page enter: slide up 28px with a 4px blur-in; children staggered by 0.03s.
- Dialogs scale from 0.97 to 1.
- Small hover motions only. Respect `prefers-reduced-motion` everywhere. Sound is off by default.

### Accessibility
- All text passes WCAG AA in light and dark: body and labels 4.5:1 or more, large dot-matrix accents 3:1 or more.
- `#D94600` is below 4.5:1 on the paper, so it is only for large display text. Small orange text uses `#B83B00` (light) or `#FF7A33` (dark).

### Subtle guardrails
1. Never call it "extracted" or "lite". It is **Subtle**: the same system at a lower volume.
2. One orange accent; no multi-colour UI.
3. One hard edge per surface level: sheet, dialog, nav, primary button. Nothing else gets a shadow.
4. No gradients on components; the grain and the bottom flare are the only textures.
5. Doto appears at most once per view.
6. Dropdowns keep the custom chevron, inset from the right edge.
