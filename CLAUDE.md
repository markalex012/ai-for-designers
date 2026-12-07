# CLAUDE.md — AI for Designers (Project 007)

Persistent instructions for Claude Code. Full requirements: `PROJECT_HANDOVER.md`. Current state: `PROJECT_STATUS.md`.

## Project
- Multilingual (EN default, HE RTL, RU LTR) educational website built from Mark Taslitski's book `AI_For_Design_RusFull.docx` (Russian).
- Owner/author/copyright holder: Mark Taslitski. GitHub: `markalex012`. Architecture/quality review: ChatGPT.

## Hard rules
- **The book is private.** Never commit, publish or upload `AI_For_Design_RusFull.docx` or anything under `private/` (extracted text, illustrations). Both are in `.gitignore`. Illustrations move to public assets only after owner approval, one by one, with provenance recorded.
- No commit, push, deploy, repo creation or file deletion without explicit owner approval in chat.
- Work phase by phase (see `ROADMAP.md`). Do not start a phase before the previous one is approved.
- Never invent completed work; report only verified deliverables, with test evidence.
- Never silently omit, replace or invent book content. Mark every block as **Book** (original) or **New** (added educational content). Outdated facts are flagged separately with verifiable sources, never silently rewritten.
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
