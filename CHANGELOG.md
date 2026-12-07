# CHANGELOG — AI for Designers

All notable changes, decisions and test results. Dates are ISO (YYYY-MM-DD).

## 2026-12-07 — First preview deploy
- Owner asked to publish the prototype on GitHub Pages. Pages enabled (source: GitHub Actions); `deploy.yml` run 47858974263 succeeded from `phase1/astro-skeleton` (f402cee).
- Live: https://markalex012.github.io/ai-for-designers/ — root redirects to `/en/`; HE module RTL, fonts, RU/EN pages and Pagefind files return 200. Pages are public to anyone with the link.
- Owner decision: keep the prototype out of search engines. `src/config.ts` `PREVIEW = true` adds `noindex, nofollow` to every page (robots.txt cannot work under a project subpath). Turn off only for the public launch, with owner approval.

## 2026-12-07 — Phase 2 started: prototype module 2.1
### Decisions (owner)
- Phase 2 approved to start with module 2.1 "Prompt by formula".
- Sensitive example (2023 real-estate report): kept as in the book, plus a new design-studio example with the same formula.
- The missing "simple formula" example in the book is filled in and marked New.
- Long AI answers are shown in full, folded.
### Added
- `@astrojs/mdx`; components `Block`, `Formula`, `Prompt` (copy button with fallbacks), `AIAnswer`.
- Module page route `/<lang>/<section>/<slug>/` with breadcrumb and draft notice; home cards link to open modules.
- Module 2.1 in RU (book text verbatim), EN and HE (draft translations).
- `check-locales.mjs` checks that every module exists in all locales with the same id.
- `TEST_REPORT_PHASE2.md`.

## 2026-12-07 — Phase 1 approved
- Owner approved Phase 1. Figure provenance complete (all 128 figures AI-generated or ChatGPT screenshots, confirmed by the owner); blocker B3 resolved.

## 2026-12-07 — Phase 1: glossary, figure provenance, translation workflow
### Decisions (owner)
- Translation workflow: Claude drafts all three languages; the owner reviews translations after the content work is done. Translated text stays `draft` until then.
- Figure rights: the owner states he made the book images; no third-party permission needed.
### Added
- `src/data/glossary.json`: 27 terms from the book with short definitions in EN/HE/RU (definitions are New content; `sourceLines` point to the book chapter).
- `check-locales.mjs` now also checks glossary terms and definitions in every locale.
- Local only (not in Git): provenance tags for all 128 book figures.

## 2026-12-07 — Phase 1: fonts and design tokens
### Added
- Self-hosted fonts (Fontsource, SIL OFL 1.1): Playfair Display + Frank Ruhl Libre (headings), IBM Plex Sans + IBM Plex Sans Hebrew (body), IBM Plex Mono (prompts); `src/styles/fonts.css`.
- Final colour, type, spacing, radius and motion tokens in `src/styles/global.css`; Hebrew overrides (font order, no italics).
- Components `SourceLabel` and `UpdateNote`; LTR prompt style; `noindex` prop in `Base.astro`.
- Internal preview page `/<lang>/design/` (noindex, `data-pagefind-ignore`); 9 new UI keys per locale.
### Verified
- All text/background pairs pass WCAG AA (lowest 5.49:1); table in `DESIGN_SYSTEM.md`.
- Browser, `/he/design/`: no horizontal overflow at 800 px and desktop; all fonts loaded; Hebrew headings use Frank Ruhl Libre; prompt renders LTR, left-aligned inside the RTL page; labels and update note localised.

## 2026-12-07 — Phase 1 started (branch `phase1/astro-skeleton`)
- Owner decision: the public repo holds code and neutral docs only; `CONTENT_MAP.md`, `PROJECT_STATUS.md`, `PHASE0_REPORT.md`, `PROJECT_HANDOVER.md` stay local (added to `.gitignore`).
### Decisions (owner)
- Public repo `markalex012/ai-for-designers` (created, empty); stack Astro + Pagefind; URL prefixes `/en/ /he/ /ru/`.
### Added
- Astro skeleton (`astro.config.mjs`, `src/`), UI dictionaries EN/HE/RU, sections data, base layout, draft tokens, content schema.
- `scripts/check-locales.mjs`, `scripts/guard.mjs`; `.github/workflows/ci.yml`, `deploy.yml` (manual only).
- `.gitignore`: `dist/`, `.astro/`.
### Verified
- `npm run build` passes; RTL, language switch and 375 px layout checked in a browser.

## 2026-12-07 — Phase 0 approved
- Owner approved the Phase 0 report. Blocker B1 resolved. Phase 1 awaits confirmation of the new repo (B2) and the stack.

## 2026-12-07 — Phase 0 (Discovery), local only, not committed
### Added
- `PROJECT_HANDOVER.md` (owner brief, verbatim), `CLAUDE.md`, `.gitignore` (excludes `*.docx`, `private/`).
- Private extraction of the book (`private/book-extract/`): line-numbered text, structure JSON, 128 illustrations, illustration catalogue; `private/reading-notes.md`.
- Phase 0 documents: `PHASE0_REPORT.md`, `PROJECT_STATUS.md`, `CONTENT_MAP.md`, `ARCHITECTURE.md`, `DESIGN_SYSTEM.md`, `ROADMAP.md`, `ACCEPTANCE_CRITERIA.md`, `README.md`.
### Verified
- No existing implementation locally or on GitHub (`gh auth status`: logged in as markalex012; 14 repos reviewed).
- Book fully readable; 128/128 images extracted, no duplicates, none unreferenced.
### Decisions pending (owner)
- New repo `ai-for-designers`; Astro + Pagefind; blockers B1–B11 in `PROJECT_STATUS.md`.
