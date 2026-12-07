# CLAUDE.md — AI for Designers (Project 007)

Persistent instructions for Claude Code. Full requirements: `PROJECT_HANDOVER.md`. Current state: `PROJECT_STATUS.md`.

## Project
- Multilingual (EN default, HE RTL, RU LTR) educational website built from Mark Taslitski's book `AI_For_Design_RusFull.docx` (Russian).
- Owner/author/copyright holder: Mark Taslitski. GitHub: `markalex012`. Architecture/quality review: ChatGPT.

## Hard rules
- **The book is private.** Never commit, publish or upload `AI_For_Design_RusFull.docx` or anything under `private/` (extracted text, illustrations). Both are in `.gitignore`. Owner decision 2026-12-07: **all 128 book figures are approved** for the site (each copied to `src/assets/figures/` with provenance in `src/data/figures.json`), used in the chapter where they appear in the book.
- No commit, push, deploy, repo creation or file deletion without explicit owner approval in chat. Owner decision 2026-12-07: **standing approval to commit, push and deploy the noindex preview** after each finished and tested part while the site is being filled. This does not cover file deletion, removing `noindex` (`PREVIEW`), the public launch, or anything outside this repo.
- Owner decision 2026-12-07 (B4): all chapters are transferred, including off-topic ones (music, sales scripts, interviews, role prompts for other professions), into their sections per `CONTENT_MAP.md`, at the end of the queue.
- Work phase by phase (see `ROADMAP.md`). Do not start a phase before the previous one is approved.
- Never invent completed work; report only verified deliverables, with test evidence.
- Never silently omit, replace or invent book content. Mark every block as **Book** (original) or **New** (added educational content) in the source (`<Block origin>`). Owner decision 2026-12-07: these marks are **not shown on screen**, and the site does not mention the book anywhere except the footer. Outdated facts are flagged separately with verifiable sources, never silently rewritten.
- No authentication, payments, analytics, external AI APIs, or API keys without separate approval.
- Localized copyright footer naming Mark Taslitski on every page.
- Technical documentation in English.

## Working files
- `private/book-extract/book_text.md` — line-numbered text extract (cite as `L<line>`).
- `private/book-extract/book_structure.json` — headings, images, links.
- `private/book-extract/illustrations/fig-NNN.*` — embedded images in book order.
- `CONTENT_MAP.md` — chapter → site-section mapping (source of truth for coverage).

## Keep updated
`PROJECT_STATUS.md`, `CHANGELOG.md` and the relevant doc whenever a decision, assumption, blocker or test result changes.
