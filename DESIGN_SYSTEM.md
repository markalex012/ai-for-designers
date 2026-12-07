# DESIGN_SYSTEM — AI for Designers (preliminary)

Status: **Phase 0 direction only, 2026-12-07.** Tokens are finalised in Phase 1 and validated in the Phase 2 prototype.

## Direction (from handover §7)
Contemporary editorial look for interior and architecture professionals: elegant type, warm neutrals, generous whitespace, real architectural imagery, restrained motion. Avoid dashboard aesthetics, gradients and decorative clutter.

## Typography (to confirm; all open licences, self-hosted)
| Role | Proposal | Covers |
|---|---|---|
| Display / headings | A serif with Latin, Cyrillic and a matching Hebrew serif (e.g. *Frank Ruhl Libre* for HE paired with a Latin/Cyrillic serif) | Editorial feel |
| Body / UI | A humanist sans with Latin + Cyrillic + Hebrew (candidates: *Noto Sans* + *Noto Sans Hebrew*, *Rubik*, *Assistant*) | Readability in 3 scripts |
| Prompts / code | A monospace with Cyrillic (e.g. *JetBrains Mono*) | Copyable prompts |

Rules: body 18 px / 1.6 line height; measure 60–75 characters; Hebrew may need a +1 px size step; no italics in Hebrew (use weight instead).

## Colour (draft tokens, contrast to be checked for WCAG AA)
| Token | Use | Draft |
|---|---|---|
| `--paper` | Page background | warm off-white |
| `--ink` | Body text | near-black warm grey |
| `--stone` | Secondary text, rules | warm grey |
| `--clay` | Accent, links, focus | terracotta |
| `--sage` | "New content" label | muted green |
| `--sand` | "From the book" label background | light sand |
| `--alert` | Outdated / correction notes | muted amber |

Dark mode is optional (Phase 4) and must keep the same semantic tokens.

## Layout
- 12-column grid; single reading column for chapters with a side rail (TOC / progress) that flips side in RTL via logical properties.
- Breakpoints: 360 / 768 / 1024 / 1440.
- Spacing scale on 4 px steps (4, 8, 12, 16, 24, 32, 48, 64, 96).

## Components (inventory for Phase 1)
Header with language switcher · section nav · breadcrumb · chapter hero (book figure) · `BookBlock` / `NewBlock` labels · prompt card with copy button and an LTR-forced code area · step list · exercise card · quiz · "common mistakes" list · update/correction note (dated, sourced) · tool card ("as of" date) · glossary tooltip · progress tick · localised copyright footer (© Mark Taslitski).

## Imagery
- Only owner-approved book figures, each with provenance and localised alt text (`figures.json`).
- AI-generated figures are labelled "AI-generated" in the caption.
- No stock images without a recorded licence.

## Motion
Fades and short transitions only (≤ 200 ms), and none when `prefers-reduced-motion` is set.
