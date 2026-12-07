# ACCEPTANCE_CRITERIA — AI for Designers

Each criterion must be verified with evidence (test output, screenshot, checklist) before it is reported as met.

## A. Content
- A1. Every row in `CONTENT_MAP.md` §4 maps to a published module or to an owner-approved exclusion. Nothing is dropped silently.
- A2. Every module shows its origin: **From the book** vs **Added for this site**. Translated book text keeps the author's meaning (no invented facts).
- A3. Every `OUT`/`VER` item has a dated correction note with a verifiable source, or is listed on the Updates page (S21). The original claim stays visible as book text.
- A4. Outdated code (L72–81, L4331–4354, L4392) is not presented as runnable. It is replaced by verified current examples or clearly marked historical.
- A5. Ready-to-copy prompts: each has a copy button, stays in the language the tool needs, and links back to its module.
- A6. Every published figure has owner approval, provenance, licence and alt text in 3 languages.
- A7. No author e-mail or other private data unless the owner approves it.

## B. Multilingual
- B1. EN (default), HE (RTL), RU (LTR): full parity of modules, navigation, metadata and UI strings. CI fails on a missing key or page.
- B2. Switching language keeps the user on the same module.
- B3. Hebrew pages: `dir="rtl"`, mirrored layout, correct bidi for English tool names, prompts and numbers.
- B4. Localised `<title>`, description, Open Graph and `hreflang` alternates on every page.
- B5. No untranslated interface text.

## C. Functionality
- C1. Search returns results within the current language, including Hebrew.
- C2. Copy-to-clipboard works by keyboard and mouse and announces success to screen readers.
- C3. Progress saves locally, survives reload, and can be cleared. No network calls.
- C4. Quizzes give feedback and work without JavaScript errors.
- C5. Prompt builder (formulas from 2.1 and A9) assembles text client-side only.

## D. Design and accessibility
- D1. WCAG 2.2 AA: contrast, focus visible, keyboard navigation, landmarks, alt text, reduced motion.
- D2. Responsive at 360, 768, 1024 and 1440 px with no horizontal scroll.
- D3. Lighthouse (mobile) on Home and one module: Performance ≥ 90, Accessibility ≥ 95, Best Practices ≥ 95, SEO ≥ 95.

## E. Security, privacy, legal
- E1. Repository contains no DOCX, no `private/` files, no secrets (CI guard).
- E2. No analytics, trackers, third-party scripts or external AI APIs.
- E3. Localised footer on every page: © Mark Taslitski, author and copyright holder.
- E4. Ethics notes are present where `CONTENT_MAP.md` flags `ETH`.

## F. Build and deploy
- F1. Documented one-command local build. A clean clone builds without errors.
- F2. GitHub Actions deploys to Pages. Zero broken internal links.
- F3. Production deploy happens only after written owner approval.
