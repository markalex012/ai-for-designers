# CHANGELOG — AI for Designers

All notable changes, decisions and test results. Dates are ISO (YYYY-MM-DD).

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
