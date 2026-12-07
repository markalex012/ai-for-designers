# AI for Designers

A multilingual (English, Hebrew, Russian) educational website based on Mark Taslitski's book *AI for Interior and Landscape Design*. It is written for interior, landscape and visual designers, architects, marketers and design students.

**Status:** Phase 0 (discovery) approved 2026-12-07. Phase 1 (architecture) in progress: site skeleton only, no learning content yet.

## Documents
| File | Contents |
|---|---|
| `PHASE0_REPORT.md` | Summary of the Phase 0 audit and the decisions requested |
| `PROJECT_HANDOVER.md` | Original requirements |
| `PROJECT_STATUS.md` | Current state, findings, blockers |
| `CONTENT_MAP.md` | Book chapter → site section inventory |
| `ARCHITECTURE.md` | Proposed technical architecture |
| `DESIGN_SYSTEM.md` | Visual direction (preliminary) |
| `ROADMAP.md` | Phases and exit gates |
| `ACCEPTANCE_CRITERIA.md` | Testable criteria |
| `CHANGELOG.md` | Changes and decisions |
| `CLAUDE.md` | Rules for the AI developer |

`PHASE0_REPORT.md`, `PROJECT_HANDOVER.md`, `PROJECT_STATUS.md` and `CONTENT_MAP.md` describe the private book in detail. By owner decision they are kept locally and are not part of this public repository.

## Private material
The source book (`*.docx`) and everything under `private/` are excluded from Git and must never be published.

## Build and deploy
Requires Node.js 22+.

```
npm ci            # install dependencies
npm run dev       # local dev server at http://localhost:4321/ai-for-designers/en/
npm run build     # locale parity check + publication guard + Astro build + Pagefind index → dist/
npm run preview   # serve dist/ locally
```

- `scripts/check-locales.mjs` fails the build if any UI string or section title is missing in EN/HE/RU.
- `scripts/guard.mjs` fails the build if a DOCX, anything under `private/`, a key-like string or an e-mail address would be published.
- CI (`.github/workflows/ci.yml`) runs `npm run build` on pull requests and non-main pushes.
- Deployment (`.github/workflows/deploy.yml`) is **manual only** (`workflow_dispatch`) and needs written owner approval.

© Mark Taslitski. All rights reserved.
