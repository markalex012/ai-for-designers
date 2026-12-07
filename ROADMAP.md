# ROADMAP — AI for Designers

Each phase starts only after the owner approves the previous one. There is a Git checkpoint (commit or tag) at the end of each approved phase, once a repository exists.

| Phase | Goal | Main deliverables | Exit gate |
|---|---|---|---|
| **0 Discovery** (approved 2026-12-07) | Audit and plan | `PROJECT_STATUS.md`, `CONTENT_MAP.md`, `ARCHITECTURE.md`, `DESIGN_SYSTEM.md`, this roadmap, `ACCEPTANCE_CRITERIA.md`, `PHASE0_REPORT.md` | Owner approves the report and answers the blocker questions |
| **1 Architecture** | Lock decisions | Final sitemap, repo created, Astro skeleton (no content), i18n keys, design tokens, figure provenance list, glossary seed, translation workflow | Owner approves repo, tech, sitemap, design tokens |
| **2 Prototype** | Prove the model end to end | Home, navigation, language switcher, footer, **one complete module in EN/HE/RU** (recommended: 2.1 *Prompt by Formula*, the core method, ready-made worked example), responsive + RTL test report, first deploy to a **preview** (private or unlisted) | Owner reviews the prototype in 3 languages |
| **3 Content migration** | All approved chapters | Modules by part, in priority order: Part 2 → Part 10 → Part 1 → Appendix A9/A4/A5 → Part 6 → Part 7 → Part 3 → Part 5 → Part 4 → Parts 8–9. Corrections page (S21). Translations drafted per module (status `draft`) | Content-completeness check against `CONTENT_MAP.md` = 100 % mapped |
| **4 Interactive** | Learning features | Search (Pagefind), prompt library with filters, prompt builder (2.1 and A9 formulas), quizzes / self-assessment, localStorage progress, tool directory | Feature tests pass |
| **5 QA** | Release quality | Accessibility (WCAG 2.2 AA), RTL/LTR review, broken links, performance budget, security guard, translation QA, test report | All acceptance criteria met |
| **6 Publication** | Go live | Owner approval → production deploy → maintenance guide (how to update content, tools "as of" dates, add a language) | Owner sign-off |

## Effort notes
- Translation is the critical path: ~115,000 words / ~864,000 characters of Russian source (measured on the extract). AI-drafted EN/HE translations still need **human review**, especially Hebrew. Decision 2026-12-07: the owner reviews all translations in one pass after the content work is finished and returns corrections; nothing is marked `reviewed` before that.
- Parts 8 and 9 and the Midjourney chapters need the most "New" correction content.

## Not in scope without separate approval
Authentication, payments, analytics, external AI APIs, comments, newsletters.
