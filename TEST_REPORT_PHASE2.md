# Phase 2 test report — prototype module 2.1

Date: 2026-12-07. Build: local `npm run build` on branch `phase1/astro-skeleton` (uncommitted at the time of testing). Browser: the Claude desktop app's built-in browser (Chromium), served by `astro preview`.

## Automated checks
| Check | Result |
|---|---|
| Locale parity (`check-locales.mjs`): UI keys, sections, glossary, modules | Pass — 35 keys, 21 sections, 27 terms, 1 module × 3 locales |
| Parity check catches a missing translation (HE module file removed temporarily) | Pass — build fails with "Module … missing in he" |
| Publication guard (`guard.mjs`) | Pass — 40 files, no DOCX, `private/`, secrets or e-mails |
| Astro build | Pass — 10 pages |
| Pagefind | Pass — 3 languages, 6 pages (3 home + 3 module), design pages excluded |

## Manual checks
| Check | Page | Result |
|---|---|---|
| No horizontal scroll at 375 px | `/he/…/prompt-formula/` | Pass (scrollWidth = clientWidth = 375) |
| No horizontal scroll at desktop width | `/ru/…/prompt-formula/` | Pass |
| `dir="rtl"`, block rule on the right, list numbers on the right | HE module | Pass |
| Book / New labels on every block | RU module | Pass — 13 blocks: 10 book, 3 new |
| AI answers folded by default, open on click | HE module | Pass — 5 answers, 0 open on load |
| Copy button | HE module | Pass after fix — the Clipboard API is blocked in the test browser; the `execCommand` fallback copied and the label changed to "הועתק" |
| Language switcher keeps the module | EN module | Pass — links to `/he/` and `/ru/` versions |
| `hreflang` alternates + `x-default` | EN module | Pass |
| Heading order | EN module | Pass — h1 → h2 → h3, no skipped levels |
| Home links to the open module | `/en/` | Pass — "Prompt Engineering" card shows "Available" and links to 2.1 |

## Not tested yet
- Real phones and Safari/Firefox; screen readers.
- Keyboard-only walk-through (focus styles exist from Phase 1 but were not re-checked on the new components).
- Native-speaker review of EN and HE (owner reviews all translations at the end, decision 2026-12-07).
