# DESIGN_SYSTEM — AI for Designers (preliminary)

Status: **Phase 1 tokens set, 2026-12-07.** Fonts, colours and scales below are implemented in `src/styles/global.css` and `src/styles/fonts.css`; they are validated in the Phase 2 prototype. Internal preview: `/<lang>/design/` (noindex, excluded from search).

## Direction (from handover §7)
Contemporary editorial look for interior and architecture professionals: elegant type, warm neutrals, generous whitespace, real architectural imagery, restrained motion. Avoid dashboard aesthetics, gradients and decorative clutter.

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
| `--paper` | `#f7f3ee` | Page background |
| `--surface` | `#ffffff` | Cards |
| `--ink` | `#2a2522` | Body text |
| `--stone` | `#625951` | Secondary text |
| `--rule` | `#ddd4ca` | Rules, borders |
| `--clay` | `#9a4a28` | Accent, links, focus |
| `--sage` / `--sage-bg` | `#4f6150` / `#e6ece3` | "New content" label |
| `--sand` | `#efe5d6` | "From the book" label background |
| `--alert` / `--alert-bg` | `#7a4e0e` / `#fbf1de` | Update / correction notes |

Contrast (text pairs need ≥ 4.5:1): ink/paper 13.71 · stone/paper 6.20 · stone/sand 5.49 · clay/paper 5.62 · sage/surface 6.65 · sage/sage-bg 5.53 · alert/alert-bg 6.41. clay/rule 4.24 is used only for the focus outline (non-text, needs ≥ 3:1).

Dark mode is optional (Phase 4) and must keep the same semantic tokens.

## Layout
- 12-column grid; single reading column for chapters with a side rail (TOC / progress) that flips side in RTL via logical properties.
- Breakpoints: 360 / 768 / 1024 / 1440.
- Spacing scale on 4 px steps (4, 8, 12, 16, 24, 32, 48, 64, 96) as `--space-1` … `--space-9`; `--radius: 4px`.

## Components
Implemented: `SourceLabel` (Book / New), `UpdateNote` (dated, sourced), LTR prompt block, localised footer, language switcher.

Inventory still to build:
Header with language switcher · section nav · breadcrumb · chapter hero (book figure) · `BookBlock` / `NewBlock` labels · prompt card with copy button and an LTR-forced code area · step list · exercise card · quiz · "common mistakes" list · update/correction note (dated, sourced) · tool card ("as of" date) · glossary tooltip · progress tick · localised copyright footer (© Mark Taslitski).

## Imagery
- Only owner-approved book figures, each with provenance and localised alt text (`figures.json`).
- AI-generated figures are labelled "AI-generated" in the caption.
- No stock images without a recorded licence.

## Motion
Fades and short transitions only (`--duration: 150ms`, ≤ 200 ms), and none when `prefers-reduced-motion` is set.
