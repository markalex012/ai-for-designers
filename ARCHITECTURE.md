# ARCHITECTURE — AI for Designers

Status: **Phase 0 proposal, 2026-12-07. Not implemented. Awaiting owner approval.**

## 1. Starting point (audit result)

- `D:\Development\AIForDesigners` has no site code and no Git repository. It holds only the private book, the handover documents and `private/`.
- GitHub account `markalex012`: no repository for this project exists. The closest is **PromptLab2036** ("Interactive multilingual AI and Prompt Engineering Academy", GitHub Pages, Supabase auth). It overlaps in topic (prompt engineering) but is a different product and uses authentication, which this project must not add without approval. It is **not** a reusable base; at most a reference for patterns (e.g., `progress-storage.js`). Owner decision recorded in `PROJECT_STATUS.md`.

## 2. Proposal: new repository

- Name: `ai-for-designers` (public, GitHub Pages). It is created **only after owner approval**.
- The book DOCX, `private/` and unapproved illustrations never enter the repository (`.gitignore` already set up). A pre-commit check (Phase 2) blocks `*.docx` and `private/`.

## 3. Technology (recommended)

| Need | Choice | Why |
|---|---|---|
| Static site generator | **Astro** (static output) | Content-first, ships no JS by default, built-in i18n routing (`i18n.locales`, `defaultLocale`, `prefixDefaultLocale`; confirmed in Astro docs via Context7), typed content collections |
| Content | Markdown/MDX per locale + JSON/YAML data (prompts, tools, glossary, quizzes) | Content separate from presentation; translators edit text files only |
| Search | **Pagefind** (static index built at deploy time, per language) | No server, no API key. To verify in Phase 1: Hebrew tokenisation quality |
| Interactivity | Small vanilla-JS / Astro islands: copy button, prompt builder, quiz, progress | No framework lock-in; works offline |
| Progress | `localStorage` only (opt-in, clearable) | No accounts, no analytics, as required |
| Hosting | GitHub Pages via GitHub Actions (`withastro/action` or plain build + `actions/deploy-pages`) | Free, matches the requirement. `base` set to `/ai-for-designers/` unless a custom domain is approved |
| Fonts | Self-hosted, open-licence (Latin + Hebrew + Cyrillic coverage) | No third-party requests |

Alternative considered: plain HTML + JSON (PromptLab2036 style). It is rejected because three locales × ~130 modules would mean heavy duplication without a build step. Eleventy is a viable fallback if the owner prefers it.

## 4. Information architecture and URLs

- Locales: `en` (default), `he` (RTL), `ru`. Proposed `prefixDefaultLocale: true` → `/en/…`, `/he/…`, `/ru/…`, with `/` redirecting to `/en/`. This keeps every locale symmetric, which makes "switch language, stay on the same page" a simple path swap.
- Section slugs are identical in all locales (English slugs), e.g. `/he/prompt-engineering/formula/`. Titles and metadata are localised.
- Sitemap: see `CONTENT_MAP.md` §3 (S01–S21).

## 5. Content model (per module)

```
src/content/modules/<locale>/<section>/<slug>.mdx
frontmatter:
  id: "2.1"                 # CONTENT_MAP id; same across locales
  section: prompt-engineering
  title, description        # localised
  sourceLines: "L456-L632"  # traceability to the book
  origin: book | new | mixed
  status: draft | reviewed | approved
  translation: { from: ru, reviewedBy: "", date: "" }
  outdated: [ { claim, correction, source, checked: 2026-12-07 } ]
  figures: [ fig-024 ]      # only owner-approved figures
```

Body components (implemented in Phase 2, `src/components/`):
- `<Block origin="book|new" lines="L…">` — every content block. The origin and `lines` are kept as `data-origin` / `data-source` for audits; no label is shown on screen (owner decision 2026-12-07). `SourceLabel` is no longer rendered.
- `<Formula parts={[…]} />` — a prompt formula shown as chips.
- `<Prompt [ltr]>` — a ready-to-use prompt with a Copy button (Clipboard API, then `execCommand`, then text left selected). `ltr` keeps English image prompts left-to-right inside Hebrew pages.
- `<AIAnswer>` — a full AI answer from the book, folded in `<details>` (owner decision 2026-12-07).
- `<UpdateNote>` — dated correction with a source link.

Planned: `<Exercise>`, `<Quiz>`, interactive prompt builder. Exercises and common mistakes are plain `new` blocks for now.

The Russian module text is generated from the private extract by a local script so that book blocks match the book word for word; EN and HE are translations (status `draft` until the owner reviews them). MDX is enabled with `@astrojs/mdx`. Module pages: `src/pages/[lang]/[section]/[slug].astro`.

Data collections: `prompts.json` (id, module, locale texts, tags: interior/landscape/marketing…), `tools.json` (name, url, category, "as of" date, verified flag), `glossary.json`, `quizzes.json`, `figures.json` (provenance, licence, alt text per locale).

## 6. Multilingual and RTL

- `<html lang dir>` set per locale; layout uses CSS logical properties (`margin-inline-start`, `inset-inline`, etc.) so RTL needs no separate stylesheet.
- Mixed Hebrew/English: wrap Latin tokens (tool names, prompt code, `--ar 16:9`) in `<bdi>` or `dir="ltr"` spans. Prompts that must stay in English (e.g. Midjourney) are shown LTR inside RTL pages, with a localised explanation.
- Language switcher maps to the same module `id`. If a translation is missing, the build **fails** (parity requirement); no silent fallback in production.
- UI strings in `src/i18n/{en,he,ru}.json`; a CI check fails on any missing key.

## 7. Quality gates (CI, Phase 2+)

- Build, link check, locale-parity check (same module ids and UI keys in 3 locales).
- Accessibility: axe/pa11y on key pages; Lighthouse budget (performance ≥ 90, accessibility ≥ 95).
- Guard: fail if any `*.docx`, `private/` path, e-mail address or key-like string is committed.

## 8. Security and privacy

- No backend, no accounts, no analytics, no external AI APIs, no API keys.
- No third-party scripts or fonts. Outbound links use `rel="noopener noreferrer"`.
- `localStorage` progress only, with a "clear my progress" control.

## 9. Open decisions for the owner

1. Approve a new repo `ai-for-designers` (name, public visibility).
2. Approve Astro + Pagefind (or choose Eleventy / plain HTML).
3. URL scheme: `/en/` prefix (recommended) vs. un-prefixed English.
4. Custom domain or `markalex012.github.io/ai-for-designers/`.
