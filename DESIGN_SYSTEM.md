# DESIGN_SYSTEM — AI for Designers

Status: **v2, 2026-12-07** (owner feedback: v1 was too plain, no icons, dull colour). v1 tokens were set in Phase 1. Fonts, colours and scales below are implemented in `src/styles/global.css` and `src/styles/fonts.css`; they are validated in the Phase 2 prototype. Internal preview: `/<lang>/design/` (noindex, excluded from search).

## Direction (from handover §7)
Contemporary editorial look for interior and architecture professionals: elegant type, warm neutrals, real architectural imagery, restrained motion. v2 adds colour and life: a dark header and footer, a hero with layered book figures, one colour tone per section, Lucide icons, tinted page bands and coloured components. Gradients are allowed only in small accents (brand mark, prompt caption).

## Typography (final for Phase 1; all SIL OFL 1.1, self-hosted via Fontsource)
| Role | Latin + Cyrillic | Hebrew | Weights |
|---|---|---|---|
| Display / headings (`--font-serif`) | Playfair Display | Frank Ruhl Libre | 600 |
| Body / UI (`--font-sans`) | IBM Plex Sans | IBM Plex Sans Hebrew | 400, 600 |
| Prompts / code (`--font-mono`) | IBM Plex Mono | (prompts are English, LTR) | 400 |

- Each font loads only the script subsets needed (`unicode-range`), so a page downloads only what it renders.
- `:lang(he)` puts the Hebrew families first; `em`/`i` in Hebrew render as weight 600, not italics.
- Prompts are always `dir="ltr"`, left-aligned and monospace, also inside RTL pages.
- Body 18 px / 1.6; measure `--measure: 70ch`; type scale `--text-sm` … `--text-3xl`.

## Colour (implemented; WCAG AA checked)
| Token | Value | Use |
|---|---|---|
| `--paper` | `#f6f1e9` | Page background; text on the dark header/footer |
| `--surface` | `#ffffff` | Cards |
| `--ink` | `#211d1a` | Body text; header and footer background |
| `--stone` | `#5f564e` | Secondary text |
| `--rule` | `#e2d8ca` | Rules, borders |
| `--clay` / `--clay-bg` | `#a5441c` / `#fbe9df` | Brand accent, links, focus, buttons |
| `--alert` / `--alert-bg` | `#7a4e0e` / `#fbf1de` | Update / correction notes |

### Section tones
Each section in `src/data/sections.json` has a `tone`; the class `.tone-<name>` sets `--t` (strong) and `--t-bg` (tint) for its card, page band, headings bar and icons.

| Tone | Strong | Tint | Strong on tint |
|---|---|---|---|
| clay | `#a5441c` | `#fbe9df` | ≥ 5.18:1 |
| sage | `#2f6b4a` | `#e2f0e6` | ≥ 5.18:1 |
| ochre | `#87570a` | `#fbefd3` | ≥ 5.18:1 |
| sea | `#1d5c78` | `#ddeef5` | ≥ 5.18:1 |
| plum | `#7d3566` | `#f5e3ee` | ≥ 5.18:1 |
| olive | `#5a6418` | `#eef0d8` | ≥ 5.18:1 |

Paper on ink: 14.88:1. Dark mode is optional (Phase 4) and must keep the same semantic tokens.

## Icons
Lucide (`@lucide/astro`, ISC licence) through `src/components/Icon.astro` (PascalCase name, `aria-hidden`, stroke 1.75; an unknown name fails the build). Each section has an `icon` in `sections.json`.

## Layout
- 12-column grid; single reading column for chapters with a side rail (TOC / progress) that flips side in RTL via logical properties.
- Breakpoints: 360 / 768 / 1024 / 1440.
- Spacing scale on 4 px steps (4, 8, 12, 16, 24, 32, 48, 64, 96) as `--space-1` … `--space-9`; `--radius: 6px`, `--radius-lg: 16px`, two shadow levels.
- Responsive rules at 860 px and 480 px; checked at 375 px with no horizontal overflow.

## Components
Implemented: header (brand mark, pill language switch) · home hero (eyebrow, CTA button, layered figures) · section cards · section page band + intro + module list · breadcrumb · module band with hero figure · `Block` (Book/New origin kept in `data-origin` only, not shown on screen, owner decision 2026-12-07) · `Formula` (numbered coloured chips) · `Prompt` card (LTR text, copy button) · `AIAnswer` (collapsed) · `Figure` (responsive WebP from `src/assets/figures`, localised alt) · `UpdateNote` · `Icon` · localised footer.

Still to build: step list · exercise card · quiz · "common mistakes" list styling · tool card ("as of" date) · glossary tooltip · progress tick.

## Imagery
- Book figures (all 128 approved by the owner 2026-12-07), stored as WebP (max 1600 px, quality 80) in `src/assets/figures/`, each with provenance and localised alt text (`figures.json`).
- AI-generated figures are labelled "AI-generated" in the caption.
- No stock images without a recorded licence.

## Motion
Fades and short transitions only (`--duration: 150ms`, ≤ 200 ms), and none when `prefers-reduced-motion` is set.
