# CHANGELOG — AI for Designers

All notable changes, decisions and test results. Dates are ISO (YYYY-MM-DD).

## 2026-12-11 — Practice workshops, visual tools catalogue and plugin cases

- Added 12 new worked practice cases each to Video & Avatars, Teaching and Business Automation in RU/EN/HE (108 pages). Section totals are 24, 18 and 20. Each case includes inputs, two prompts, an independent task, deliverables and a four-criterion self-check.
- Added five step-by-step plugin case studies in three languages (15 pages) and replaced the curated agent case group with PC1-PC5. Historical agent lessons remain available.
- Added a responsive 17-record tools catalogue with search, category/status filters, course anchors and official links. Two historical entries are explicitly labelled; the home badge counts tools rather than overview articles.
- Preserved 78 original module hashes and all original Book blocks in nine updated intros. Existing shopping, exercises and SketchUp expansions remain intact.
- Validation: full build and existing locale/publication guards PASS; all 123 new pages and 51 catalogue anchor destinations verified; eight filter assertions and numeric fixtures PASS. Real-browser search, combined filters, empty state and reset PASS; Hebrew RTL at 390px has no horizontal overflow.
- Examples are educational fixtures, not completed client work or deployed integrations. No new dependencies or external API connections.

## 2026-12-10 — Section S14 becomes "Plugins and Projects"

- Owner decision 2026-12-10: keep the book chapters, put new modules first; non-ChatGPT chapters (Coze, Telegram, chains, virtual twin, scenarios) stay in the section.
- S14 renamed (EN "Plugins and Projects", HE "תוספים ופרויקטים", RU "Плагины и проекты"); slug `gpt-agents` kept so URLs do not change.
- New modules P1–P5 in EN/HE/RU (origin New, draft), based on OpenAI help "Plugins in ChatGPT", "Projects in ChatGPT" and the custom GPT retirement FAQ (read 2026-12-10):
  P1 what changed, P2 a project for a design studio, P3 building a plugin, P4 moving a GPT to a plugin, P5 practice (brief plugin + client project).
- Section page: optional `groups` in sections.json split the module list into "ChatGPT plugins and projects" (New) and "Agents: principles, scenarios and other platforms" (book).
- Intro: New lead block before L3608. Pointer UpdateNotes (checked 2026-12-10) in 6.1, 6.4, 6.13, 6.14, 6.18, A4.
- Glossary: new terms ChatGPT plugin, ChatGPT project. Site description, interior-design pathway step 3 and exercise E5 point to the new modules.
- Build: parity OK (143 modules × 3, 29 glossary terms), guard 638 files, Pagefind 492 pages.

## 2026-12-09 — Actuality audit of site content

- Audited all modules and intros for time-sensitive claims; most were already covered by dated notes (2026-12-07..09).
- New dated UpdateNotes (New, checked 2026-12-09) in EN/HE/RU:
  - GPT agents intro and 6.1: custom GPTs retire on 2026-12-11 (2027-02-28 for some enterprise workspaces), replaced by ChatGPT plugins and projects (help.openai.com 20001519).
  - 6.12 virtual twin integration: Bot Framework SDK no longer updated or maintained; Microsoft 365 Agents SDK suggested (learn.microsoft.com).
  - 7.1 platform texts: Twitter renamed X (2023).
  - 10.1 interfaces: Canva acquired Leonardo.Ai (July 2024, Canva newsroom); Kandinsky 6.5 Image/Video presented November 2026 (AK&M, secondary source).
  - 10.6 upscale: Photoshop Generative Upscale (Firefly Upscaler 2, Topaz Gigapixel, Topaz Bloom; 10/20 generative credits) (helpx.adobe.com, updated 2026-11-10).
- Glossary: GPT agent and GPT Store definitions mention the retirement.
- Exercise E5 (agent): fallback to a ChatGPT project/plugin or another platform.
- Not changed: Dialogflow (no official shutdown date found); Let's Enhance (still operating, vendor sources only).
- Build: parity OK (138 modules × 3), guard 623 files, Pagefind 477 pages; Updates page shows 76 notes per locale.

## 2026-12-09 — Short site copyright on the About page
### Changed
- Owner request: the book's copyright notice (L29–L32, about a book for personal use) is replaced on the About page by a short site version (New, EN/HE/RU): rights reserved; materials may be read and used for personal learning; course prompts may be copied and used in one's work; copying, publishing or commercial use needs the author's written permission; Elya Milner's works are published with her permission. Replacement recorded in a source comment.
### Tested
- `npm run build` (guard 623 files, Pagefind 477 pages).

## 2026-12-09 — S20 About the author
### Added
- `src/content/intros/{ru,en,he}/about.mdx` from the front matter: author (L4), dedication (L5), prelude (L7–L8), ChatGPT review (L9–L20, labelled as written by ChatGPT), preface (L24–L28), copyright (L29–L32). RU verbatim; EN/HE translated (draft). Cover image fig-001 as the hero (`figures.json` entry added).
- Owner decisions: the review is published; no contact is shown instead of the author's e-mail (L33 not published); this page is the only place besides the footer that talks about the book. Not published: title lines L1–L3, table-of-contents image (L21–L22), source headings L6 and L23. All recorded in a source comment.
- Section pages with an introduction but no modules no longer show "Modules are being prepared"; the home card shows "Available" without a count.
### Tested
- `npm run build` (guard 623 files, Pagefind 477 pages); no e-mail in the built About pages. Browser: RU About with hero and five sections; HE at 375 px without horizontal overflow.

## 2026-12-09 — Elya Milner's works credited
### Changed
- Owner decision: Elya Milner gave permission to use her works, and the owner confirmed that fig-068–080, 098, 111 and 117–120 (19 figures) are her works, not AI images. `figures.json` records them as `Designer work`, rights Elya Milner, with `author` (EN/HE/RU) and `permission: 2026-12-09`.
- `Figure.astro`: figures with an author always show "Work by …" (localized key `figure.by`) instead of the AI label; on module heroes the credit is overlaid on the image.
- Her works added to the new modules: V1 (fig-074, fig-075), V2 (fig-079, fig-098), V3 (fig-071, fig-111), SU1 (fig-070, fig-073), SU2 (fig-118, fig-117), SU3 (fig-069, fig-068).
### Tested
- `npm run build` (parity 53 UI keys, guard 620 files, Pagefind 477 pages). Browser: credit visible on hero and inline figures in RU and HE (375 px), and on her figures in the original modules (e.g. 6.20).

## 2026-12-09 — New draft modules: Visualization, SketchUp and AI, Exercises
### Added
- Owner request: draft new content for sections without book chapters. All blocks are `origin="new"`, `status: draft`; RU is the source text, EN/HE are translations.
- S07 Visualization and Rendering: V1 AI visualization workflow (8 steps, prompt template, generation log), V2 prompts for interior and exterior visualization (6 prompt blocks, kitchen/garden/facade examples, common mistakes), V3 client-ready renders (checklist, labelling, concept vs working design).
- S08 SketchUp and AI Workflows: SU1 from a SketchUp view to an AI image, SU2 AI Render in SketchUp, SU3 from an AI concept back to a model. SU2 update notes (checked 2026-12-09): SketchUp AI announced 2025-12-10, AI Render formerly SketchUp Diffusion (Trimble news); available on Desktop, iPad and Web, English-based models (SketchUp Help); 10 credits per image, credits in Go/Pro/Studio subscriptions, charged on saving to the gallery (Trimble pricing page). Not stated: whether AI Render keeps model geometry; the text tells readers to compare with the model.
- S15 Practical Exercises: E1–E6, three exercises each with linked modules and self-check criteria.
- `curated.json`: SU2 added to the S17 tool links. `sections.json` source notes updated for S07, S08, S15.
### Tested
- `npm run build`: locale parity (138 modules × 3 locales), publication guard (620 files), Pagefind 477 pages. Browser: S07 lists V1–V3; HE SU2 and E1 at 375 px without horizontal overflow, English prompts LTR, pager links SU1/SU3. No book mention outside the footer.

## 2026-12-09 — Aggregated sections: Updates, Prompt Library, Glossary, pathways, cases
### Added
- `src/lib/aggregate.ts`: extracts every `<UpdateNote>` and `<Prompt>` from module and intro MDX at build time, in course order. No content is copied by hand; each item links back to its module.
- S21 Updates and Corrections: 66 dated notes per locale grouped by section, with module and source links.
- S16 Prompt Library: 1,083 prompts per locale grouped by section, with section filter chips, text search, a live count and copy buttons.
- S19 Glossary: 27 terms, alphabetical in the page language, each with its terms in the other two languages and a stable anchor.
- `src/data/curated.json` (New, EN/HE/RU): S05 interior design route (5 steps, 27 links), S06 landscape route (5 steps, 21 links), S18 case studies (3 groups, 12 links), S17 links to tool modules (10.1, 8.7, 9.3, 1.10, 1.9, 6.17, 6.18).
- Home cards show counts for these sections. Aggregated lists are excluded from Pagefind to avoid duplicate results.
### Changed
- The copy-button script moved from the module page into `Prompt.astro`, so copy works wherever a prompt is shown.
### Tested
- `npm run build`: locale parity (52 UI keys), publication guard (584 files), Pagefind 441 pages. Browser: library filter (section chip and search) updates the count; copy button works on a real click; HE updates, library, glossary and interior route at 375 px without horizontal overflow; home shows the new counts.

## 2026-12-09 — Appendices A1 (AI tools overview) and A2 (collage styles)
### Added
- Module A1 Overview of the main AI tools (17 tool cards) as the first module of S17 "AI Tools Directory", and module A2 Processing styles for collages in S04 after 10.20, in EN/HE/RU (draft; EN/HE translated from RU).
- A1: a New intro (prices and statuses are from 2024; check pricing pages) and update notes (checked 2026-12-09): ChatGPT plans Free/Go/Plus/Pro (chatgpt.com/pricing); Midjourney web interface (Midjourney docs); DALL-E 3 replaced in ChatGPT by GPT-4o image generation on 2025-03-25 (OpenAI); Sora closed (web/app 2026-04-26, API 2026-09-24; OpenAI Help); Copy.ai now a go-to-market AI platform (copy.ai); Runway at runway.com (Runway); Claude Pro $20/month monthly, $17 annually, Max from $100 (claude.com/pricing); Gemini paid access via Google AI Plus/Pro/Ultra (gemini.google); DeepL Pro Individual €7.49/month billed annually in Germany (deepl.com); Canva Pro US$18/month (canva.com); Grammarly in 20+ languages (grammarly.com).
- A2: a New block on adding a style to a generator prompt as a short phrase, with a pointer to the collages module.
- Source fixes: A2 title «Различные стилей …» → «Различные стили …»; trailing periods and colons in titles dropped. Recorded in source comments.
### Tested
- `npm run build`: locale parity (126 modules × 3 locales), publication guard (578 files), Pagefind 441 pages. Coverage script: every source line of A1 and A2 present in RU. Browser: S17 lists A1; HE A1 at 375 px without horizontal overflow, 17 tool headings, 11 update notes with source links; HE A2 with 10 style headings, previous link to 10.20. Book mentioned only in the footer.

## 2026-12-09 — Appendix A3 (role prompt examples)
### Added
- Module A3 Role prompt examples (20 roles for other professions) in S03 after A9, in EN/HE/RU (draft; EN/HE translated from RU). Off-topic per CONTENT_MAP; transferred per owner decision B4.
- New blocks: how the role formula applies to any profession (intro); AI in a doctor or psychologist role does not replace a specialist, no unnecessary health data in the chat (after the psychologist role).
- Source notes: trailing colons in the role headings and the appendix title dropped; the two HR roles (L7723, L7735) kept as in the source.
### Tested
- `npm run build`: locale parity (124 modules × 3 locales), publication guard (572 files), Pagefind 435 pages. Coverage script: every source line of A3 present in RU. Browser: HE A3 at 375 px without horizontal overflow, 20 role headings and prompt cards, previous link to A9. Book mentioned only in the footer.

## 2026-12-09 — Part 9 complete (modules 9.1–9.5)
### Added
- Part 9 intro (L6243–L6245, fig-087) appended to the S11 "Video and Digital Avatars" intro under a "Digital avatars" heading; L6244 «Эта часть книги» → «Эта часть раздела», recorded in a source comment.
- Modules 9.1 Creating a digital avatar, 9.2 Fine-tuning a digital avatar, 9.3 Creating a voice, 9.4 Creating content, 9.5 Animating a digital avatar, in EN/HE/RU (draft; EN/HE translated from RU). Alt text for fig-087–fig-090.
- Update notes (checked 2026-12-09): Ready Player Me shut down its services on 2026-01-31 after Netflix announced the acquisition (TechCrunch) (9.1). Replica Studios ceased operating on 2025-06-30 (MultiLingual); Play.ht could not be confirmed as available; Resemble AI is live (9.3). EU AI Act Article 50: inform people they interact with an AI system; disclose deep fakes (AI Act Service Desk) (9.4). Adobe Character Animator and Vyond are live; Plotagon could not be confirmed (9.5).
- New blocks: "fine-tuning" here is refining the avatar, not ML fine-tuning (9.2); clone a real person's voice only with written consent (9.3).
- Source fix: L6280 stray English «approachable» → «располагающего к себе» in RU, recorded in a source comment (9.1).
### Tested
- `npm run build`: locale parity (123 modules × 3 locales), publication guard (569 files), Pagefind 432 pages. Coverage script: every source line of 9.1–9.5 present in RU. Browser: S11 intro shows both parts with fig-084 and fig-087 and lists 8.1…9.5 in order; HE 9.4 at 375 px without horizontal overflow, update note with source link. Book mentioned only in the footer.

## 2026-12-09 — Part 8 complete (modules 8.5–8.7)
### Added
- Modules 8.5 Editing video with AI, 8.6 Creating Reels with AI, 8.7 Tools for creating neural video, in EN/HE/RU (draft; EN/HE translated from RU). Alt text for fig-086.
- Update notes (checked 2026-12-09): Instagram Reels can be up to 20 minutes, but Reels over 3 minutes are not recommended to new audiences (Instagram Help) (8.6). Tool prices in 8.7 date from 2024; Lumen5, InVideo, Animoto, Pictory and Canva all load; Pictory Starter $29/month billed monthly ($25 billed annually), Canva Pro listed at US$18/month for one person (Pictory and Canva pricing pages) (8.7).
- New block: use only music you have the rights to (8.6).
- Source note: trailing period in the L6178 chapter title dropped; 2024 prices kept as in the source (8.7).
### Tested
- `npm run build`: locale parity (118 modules × 3 locales), publication guard (554 files), Pagefind 417 pages. Coverage script: every source line of 8.5–8.7 present in RU. Browser: S11 lists 8.1…8.7 in order; HE 8.7 at 375 px without horizontal overflow, five tool headings, update note with source link. Book mentioned only in the footer.

## 2026-12-09 — Part 8, batch 1 (S11 intro, modules 8.1–8.4)
### Added
- S11 "Video and Digital Avatars" intro (L5842–L5850, hero fig-084) and modules 8.1 Text to Video, 8.2 Image to Video, 8.3 Video to Video, 8.4 Animating illustrations and photos, in EN/HE/RU (draft; EN/HE translated from RU). Alt text for fig-084 and fig-085.
- Book-naming phrases in the intro replaced by "this section" (L5842, L5849, L5850), recorded in a source comment.
- Update notes (checked 2026-12-09): the chapters describe assembling clips from scripts, footage and voice-over; generative models now create the footage from a text prompt, an image or a clip (Runway product page), Google Veo 3 also generates sound (DeepMind Veo page), and the OpenAI Sora app closed on 2026-04-26 (OpenAI help) (8.1). YouTube requires disclosure of realistic AI-made or altered content at upload (YouTube Help) (8.1). Single-image animation (Runway) (8.2). Runway Aleph 2.0 edits clips up to 30 s at 1080p (Runway product page) (8.3).
- New blocks: rework only footage you have rights to, with consent of people shown (8.3); AI animation can invent details, check frames against the real project (8.4).
### Tested
- `npm run build`: locale parity (115 modules × 3 locales), publication guard (545 files), Pagefind 408 pages. Coverage script: every source line of 8.1–8.4 present in RU. Browser: S11 shows the intro with hero and lists 8.1…8.4 in order; HE 8.1 at 375 px without horizontal overflow, both update notes with source links. Book mentioned only in the footer.

## 2026-12-09 — Part 4 complete (modules 4.4–4.6)
### Added
- Modules 4.4 Developing course materials, 4.5 Creating an AI curator, 4.6 Creating learning cases, in EN/HE/RU (draft; EN/HE translated from RU). Alt text for fig-045–fig-047.
- Update notes (checked 2026-12-09): AI systems that evaluate learning outcomes are high-risk under EU AI Act Annex III point 3(b); the teacher makes the final grading decision, students are told they talk to a bot (source: EU AI Act Service Desk, 4.5). Classcraft is now sold as HMH Classcraft, a K–8 classroom product, not a tool for building AI assistants (source: HMH product page, 4.5). A first guess that Classcraft had been discontinued was not confirmed and is not stated.
- New blocks: an AI lecture text is a draft, add your own expertise (4.4); build cases from real projects only with client consent and anonymised, check AI budgets against your market (4.6).
- Source notes: L2735 stray «AI» kept, EN/HE give "specialists" (4.4); «соток» areas given as m² (EN) and dunams (HE) (4.4, 4.6).
### Tested
- `npm run build`: locale parity (111 modules × 3 locales), publication guard (530 files), Pagefind 396 pages. Coverage script: every source line of 4.4–4.6 present in RU. Browser: S12 lists 4.1…4.6 in order; HE 4.5 at 375 px without horizontal overflow, both update notes with source links, "3(b)" kept left-to-right (checked by glyph position). Book mentioned only in the footer.

## 2026-12-08 — Part 4, batch 1 (Teaching, modules 4.1–4.3)
### Added
- Section S12 "Teaching and Online Courses": intro (Book, L2291–L2299, no figure; phrases naming the book replaced by "this section", recorded in a source comment) and modules 4.1 Preparing public talks, 4.2 Developing a course structure, 4.3 Creating a product line, in EN/HE/RU (draft; EN/HE translated from RU). Alt text for fig-043 and fig-044 (4.2 has no figure).
- 4.1 quiz: all four options per question, read from the soft-break continuation lines (generator `contList`); HE uses Hebrew option letters א–ד.
- New block: ChatGPT can invent statistics, studies and quotes; check every figure against the original source (4.1).
- Source notes: L2394 «Эйфелев мост» kept as in the source (4.1); L2640 stray «AI» kept, EN/HE give "specialists" (4.3).
### Tested
- `npm run build`: locale parity (108 modules × 3 locales), publication guard (521 files), Pagefind 387 pages. Coverage script: every source line of 4.1–4.3 present in RU; 28 quiz options in RU 4.1. Browser: S12 lists 4.1…4.3 in order with the intro; HE 4.1 quiz at 375 px without horizontal overflow. Book mentioned only in the footer.

## 2026-12-08 — Fix: soft-break lines in the book extract
### Fixed
- The book extract keeps text after a soft line break (Shift+Enter in the DOCX) as unnumbered continuation lines. The module generator read only numbered lines, so such text could be dropped silently. The whole book has 25 such lines: L465 (1), L628 (3) and the quiz options of 4.1 (L2413–L2431, 21).
- Module 2.1 (hand-built): the L465 formula block was marked New although the formula is in the book; now marked Book. The signature placeholders after «С уважением,» (L628: name, position, contact details) were missing and are restored in EN/HE/RU.
- Generator (`tools/content/build_module.py`): reads continuation lines, fails loudly unless a module lists the line in `contList` (rendered as list items), and accepts translations as `NNNNN.i`.
### Tested
- All 104 generated modules regenerated byte-for-byte unchanged with the new generator. `npm run build`: locale parity (105 modules × 3 locales), publication guard (509 files), Pagefind 378 pages; the 2.1 signature is in the built HTML for all three locales.

## 2026-12-08 — Part 5 complete (modules 5.5–5.8)
### Added
- Modules 5.5 Report templates, 5.6 Business plans, 5.7 Market research, 5.8 Music for corporate clients, in EN/HE/RU (draft; EN/HE translated from RU). Alt text for fig-052–fig-054 (5.7 has no figure).
- Update note (checked 2026-12-08, source: Spotify Terms of Use): a personal streaming account allows only personal, non-commercial use; music in an office, shop, restaurant or event needs a business music service, a commercially licensed library or a collecting-society licence; ChatGPT can invent tracks or get licences wrong (5.8).
- New blocks: ChatGPT cannot see a CRM without an integration, remove client data, check figures (5.5); AI figures are hypotheses, build the financial model yourself and show investor plans to an accountant (5.6); current year, web search and checked sources for trends, real data from surveys, interviews and analytics (5.7).
- Source fixes recorded in source comments: L3453 «с строительными» → «со строительными» (5.6); L3592 «фоново» → «фонового» (5.8); L3574 «Энергоемкие» kept, EN/HE translate the meaning ("high-energy").
### Tested
- `npm run build`: locale parity (105 modules × 3 locales), publication guard (509 files), Pagefind 378 pages. Coverage script: every source line of 5.5–5.8 present in RU. Browser: S13 lists 5.1…5.8 in order; HE 5.8 at 375 px without horizontal overflow, update note with source link. Book mentioned only in the footer.

## 2026-12-08 — Part 5, batch 1 (Business automation, modules 5.1–5.4)
### Added
- Section S13 "Business automation": intro (Book, L2932–L2942, no figure; phrases naming the book replaced by "this section", recorded in a source comment) and modules 5.1 Sales scripts, 5.2 Evaluating sales calls, 5.3 Job interviews, 5.4 Regulations and SOPs, in EN/HE/RU (draft; EN/HE translated from RU). Alt text for fig-048–fig-051.
- Update notes (checked 2026-12-08, source: EU AI Act Service Desk): AI that infers emotions in the workplace is prohibited under Article 5(1)(f) except for medical or safety reasons, from 2 February 2025 (5.2); AI for recruitment and candidate evaluation is high-risk under Annex III point 4; a human decides, candidates are informed (5.3).
- New blocks: no false "special offer" urgency in scripts (5.1); call recordings need consent and should be anonymised before pasting into ChatGPT (5.2); an AI-written SOP is a draft, check norms and tell employees about any monitoring (5.4).
- Source notes: L3029 stray code fence skipped (5.1); L3282 truncated sentence kept as in the source (5.4).
### Tested
- `npm run build`: locale parity (101 modules × 3 locales), publication guard (497 files), Pagefind 366 pages. Coverage script: every source line of 5.1–5.4 present in RU. Browser: S13 lists 5.1…5.4 in order; HE 5.2 at 375 px without horizontal overflow, "5(1)(f)" kept left-to-right in the RTL note (Unicode isolates, checked by glyph position). Book mentioned only in the footer.

## 2026-12-08 — Part 3 complete (modules 3.7–3.11)
### Added
- Modules 3.7 Customer Journey Map, 3.8 Targeting and retargeting, 3.9 SWOT analysis, 3.10 Semantic core, 3.11 Blogger pitch, in EN/HE/RU (draft; EN/HE translated from RU). Alt text for fig-038–fig-042.
- Update note (checked 2026-12-08, source: FTC "Disclosures 101 for Social Media Influencers"): paid or gifted posts must disclose the brand relationship in the post itself, hard to miss; a platform label alone is not enough (3.11).
- New blocks: check an AI-made CJM against real enquiries, drop-off points and reviews (3.7); retargeting pixels and cookies are personal data, consent banner that blocks them, platform rules (3.8); ChatGPT has no real search volumes, use keyword tools, build the core for your clients' language and city (3.10); current year in trend examples (3.10, 3.11).
- Source fixes recorded in source comments: L2097–L2100 missing punctuation and double space, L2103 stray "5." (3.9); L2224 typo «заинтересуетесь» → «заинтересуете» (3.11). EN/HE give «10 соток» (L2163) as 1,000 m² / a dunam.
### Tested
- `npm run build`: locale parity (97 modules × 3 locales), publication guard (482 files), Pagefind 354 pages. Coverage script: every source line of 3.7–3.11 present in RU. Browser: S09 lists 3.1…3.11 in order; EN 3.11 update note with source link; HE 3.9 at 375 px without horizontal overflow. Book mentioned only in the footer (other hits: the verb "book").

## 2026-12-08 — Part 3, batch 1 (Marketing, modules 3.1–3.6)
### Added
- Section S09 "Marketing for Designers": intro (Book, L1444–L1452, no figure; phrases naming the book replaced by "this section", recorded in a source comment) and modules 3.1 Building a marketing strategy, 3.2 Running CustDev, 3.3 Creating a USP, 3.4 Creating ads, 3.5 Audience segmentation, 3.6 Creating buyer personas, in EN/HE/RU (draft; EN/HE translated from RU). Alt text for fig-034–fig-037.
- Update note (checked 2026-12-08, source: Google Ads Help "About responsive search ads"): headlines up to 30 characters, descriptions up to 90, up to 15 headlines and 4 descriptions; the example ad does not fit (3.4).
- New blocks: current year in trend prompts (3.1); interviews are personal data: consent, anonymise before pasting into ChatGPT, check data-training settings and local law (3.2); an AI-written persona is a hypothesis to check against real clients, and the examples are tied to the Russian market (3.6).
### Tested
- `npm run build`: locale parity (92 modules × 3 locales), publication guard (467 files), Pagefind 339 pages. Coverage script: every source line of 3.1–3.6 present in RU (the only flags were short persona lines split by the bold key, checked by hand). Browser: HE 3.4 update note with source link; RU 3.6 at 375 px without horizontal overflow. Book mentioned only in the footer (other hits: "book a consultation").

## 2026-12-08 — Part 7 complete (modules 7.10–7.18)
### Added
- Modules 7.10 Creative techniques, 7.11 Marketplace content, 7.12 Email chains, 7.13 Headlines, 7.14 Naming, 7.15 Editing and proofreading, 7.16 Translation, 7.17 SEO texts, 7.18 Website copy, in EN/HE/RU (draft; EN/HE translated from RU). Alt text for fig-079–fig-083.
- Update notes (checked 2026-12-08, with sources): the FTC final rule of August 2024 bans fake reviews, including AI-generated ones, with civil penalties; use only genuine reviews with consent (7.11); Google states it has no preferred word count, so the "1000–1500 words" rule is outdated (7.17).
- New blocks: email only subscribers, consent and unsubscribe links, no bought lists (7.12); current year in trend examples (7.13, 7.17, 7.18); the model cannot check domain or trademark availability, check with a registrar and WIPO Global Brand Database (7.14); check AI edits against the original (7.15); human review of translations that safety, money or obligations depend on (7.16).
- Source notes: L5301 truncated last sentence kept as in the source (7.10); L5639 typo «упростить» → «упрости» (7.15).
### Tested
- `npm run build`: locale parity (86 modules × 3 locales), publication guard (446 files), Pagefind 321 pages. Coverage script: every source line of 7.10–7.18 present in RU. Browser: S10 lists 7.1…7.18 in order; HE 7.13 and 7.17 at 375 px without horizontal overflow, update notes with source links. Book mentioned only in the footer (other hits: the 7.9 navigation link, "Book a consultation").

## 2026-12-08 — Part 7, batch 1 (Content Studio, modules 7.1–7.9)
### Added
- Section S10 "Content Studio": intro (Book, L4547–L4556, hero fig-070; phrases naming the book replaced by "this section", recorded in a source comment) and modules 7.1 Texts for different platforms, 7.2 Content planning, 7.3 Storytelling, 7.4 Video scripts, 7.5 Warm-up sequences, 7.6 Presentations, 7.7 Multi-format content, 7.8 Lead magnets, 7.9 Writing a book with ChatGPT, in EN/HE/RU (draft; EN/HE translated from RU, hashtags localised). Alt text for fig-070–fig-078.
- New blocks: put the current year into trend prompts and check trends against recent sources (7.1, 7.2, 7.8); the "30%" result is a model-invented figure, do not present generated stories as real projects (7.3); no false urgency or invented limits, check consumer law (7.5); consent, purpose and unsubscribe for contacts collected by lead magnets (7.8); label fictional cases and fact-check (7.9).
- Update note (checked 2026-12-08, source: Amazon KDP content guidelines): KDP requires disclosing AI-generated text, images and translations when publishing or republishing; AI-assisted content need not be disclosed (7.9).
- Source fix recorded in a source comment: L4911–L4912 "5." / "6." inside a bulleted list changed to bullets (7.5).
- Generator: `keyItems` (a "Key: text" list item with a bold key that is never taken as a prompt).
### Tested
- `npm run build`: locale parity (77 modules × 3 locales), publication guard (419 files), Pagefind 294 pages. Coverage script: every source line of 7.1–7.9 present in RU. Browser: S10 shows the intro image and lists 7.1…7.9; HE 7.4 and 7.9 at 375 px without horizontal overflow; the 7.9 update note links to the KDP page. Book mentioned only in the footer (other hits: the chapter's own topic of writing books, e-books and mini books).
- Not verified: the EU Unfair Commercial Practices Directive text (EUR-Lex returned empty pages), so the 7.5 block names no specific law.

## 2026-12-08 — Appendices A6–A8
### Added
- A6 How an agent learns design, A7 Setting up an agent for learning, A8 How an agent updates its knowledge, in S14 after A5 (`order: 202–204`), EN/HE/RU (draft; EN/HE translated from RU). Alt text for fig-126, fig-127.
- Update notes (checked 2026-12-08, source: OpenAI supervised fine-tuning guide): the `prompt/completion` example is the legacy format, current training data is chat `messages` JSONL; OpenAI is winding down fine-tuning, existing customers can create jobs until 2026-12-15; links to 6.14 (A6, A7, A8).
- New blocks: an agent does not learn by itself from conversations, link to 6.6 (A6, A7, A8); site terms and image rights when collecting from Pinterest/Houzz (A6).
- Source artefact removed and recorded in a source comment: "json" / "Copy code" lines before the JSON example (A7).
### Tested
- `npm run build`: locale parity (68 modules × 3 locales), publication guard (389 files), Pagefind 271 pages. Coverage script: every source line of A6–A8 present in RU. Browser: S14 lists 6.1…6.20, A4…A8; HE A7 at 375 px without horizontal overflow, JSON block LTR, links to 6.6/6.14 return 200. Book mentioned only in the footer (other hits: generic "books on design" in the source text).

## 2026-12-08 — Part 6 complete (modules 6.11–6.20)
### Added
- Modules 6.11 Creating a virtual twin, 6.12 Virtual twin integration, 6.13 GPT agents with quizzes, 6.14 Training an agent on your own data, 6.15 Chains of GPT agents, 6.16 A GPT agent in Telegram, 6.17 Coze, 6.18 Working with the GPT Store, 6.19 Monetising agents, 6.20 Ads in agents, in EN/HE/RU (draft; EN/HE translated from RU). Alt text for fig-061–fig-069.
- Update notes (checked 2026-12-07, with sources): GPT-4 outdated, link to 6.1 (6.11, 6.13); fine-tuning new jobs only until 2026-12-15 (6.14); Integromat renamed Make in 2022 (6.15); the Telegram code uses the shut-down text-davinci-003 / openai.Completion and the pre-v20 python-telegram-bot API, kept verbatim as an outline (6.16); the Coze snippet (api.coze.com/agent.js, CozeAgent) could not be found in Coze materials, use Coze docs (6.17); the generic store of 6.18–6.19 does not match the GPT Store, custom GPTs retire on 2026-12-11 (6.18, 6.19).
- New blocks: consent of the person behind a virtual twin (6.11); API key safety (6.12); knowledge-base search (RAG) vs fine-tuning (6.14); legal labelling of ads and affiliate links (6.20). The note in 6.16 no longer says "code from the book".
- Generator: `keyPrompts` (a "Label: "prompt"" line becomes a labelled prompt). HE code blocks keep comments and placeholders in English (Hebrew comments flipped in bidi).
### Tested
- `npm run build`: locale parity (65 modules × 3 locales), publication guard (380 files), Pagefind 258 pages. Coverage script: every source line of 6.11–6.20 present in RU. Browser: S14 lists 6.1…6.20 then A4, A5; HE 6.14, 6.16, 6.17 at 375 px without horizontal overflow, code blocks LTR. Book mentioned only in the footer (other hit: "book clients").
- Not verified: the Coze developer docs render only with JavaScript, so the current Coze embed code was not read; the note says only what could be confirmed.

## 2026-12-07 — Part 6, batch 1 (GPT agents, modules 6.1–6.10)
### Added
- Section S14 "AI Assistants and GPT Agents": intro (Book, L3608–L3616; phrases naming the book replaced by "this section", recorded in a source comment) and modules 6.1 Building a basic GPT agent, 6.2 Types of GPT agents for designers, 6.3 A virtual design assistant, 6.4 Hands-on: a course sales consultant agent, 6.5 Improving the agent's answers, 6.6 How a GPT agent learns from real data, 6.7 Collecting feedback from clients, 6.8 Embedding a conversation interface, 6.9 Making the interface intuitive, 6.10 Testing, adjusting and launching, in EN/HE/RU (draft; EN/HE translated from RU). They sort before A4/A5. Alt text for fig-055–fig-060.
- Update notes (checked 2026-12-07, with sources): GPT-3/GPT-4 are outdated, choose from the current models list (6.1, 6.3); custom GPTs scheduled to retire on 2026-12-11, move scenarios to Projects or plugin instructions (6.4); an agent does not train itself on conversations, improvements come from instructions, examples and knowledge files; OpenAI fine-tuning accepts new jobs from existing customers only until 2026-12-15 (6.6).
- New block: conversation logs and feedback are personal data — inform users, keep the minimum, anonymise, no third-party transfer without consent (6.7).
- Source typos fixed and recorded: "С“здай" → "Создай", "”ример" → "Пример" (6.2).
- Generator: `fixes` (per-line source corrections), `promptBlocks` (multi-line prompts), `boldLines`, `keyParas`, `keyReplies`; headings drop list markers; a line followed by a forced list item is no longer taken as a prompt label (it had silently dropped L3904).
### Tested
- `npm run build`: locale parity (55 modules × 3 locales), publication guard (350 files), Pagefind 228 pages. All earlier modules regenerated: no changes. Coverage script: every source line of 6.1–6.10 present in the RU output. Browser: S14 lists 6.1…6.10 then A4, A5; HE 6.4 multi-line prompt and HE 6.6 update note at 375 px without horizontal overflow. Book mentioned only in the footer (other hit: "book clients").

## 2026-12-07 — Appendices A9, A4, A5
### Added
- A9 The ideal prompt formula (eight parts and 23 worked examples) in S03 after 1.10 (`order: 101`); A4 Role-play interior designer GPT agent (with the copyable system prompt) and A5 Ten conversation scenarios for a designer agent in S14 "AI Assistants and GPT Agents" (`order: 200/201`, after the Part 6 modules to come). EN/HE/RU, draft. Alt text for fig-124, fig-125, fig-128.
- New blocks: how the eight-part formula maps onto the four-element formula of 2.1, with a link (A9); "Sources" do not guarantee real sources, check links, update 2024 dates in templates (A9); tell clients the agent is AI, confirm prices and decisions, no client personal data without consent (A4).
- Update note (checked 2026-12-07, source: OpenAI help): custom GPTs scheduled to retire on 2026-12-11; use the system prompt in Projects instructions or a similar field (A4).
- Generator: `labelLines`, `promptLines`, early `listItems` for quoted bullets; `replies` strip list markers and quotes.
### Tested
- `npm run build`: locale parity (45 modules × 3 locales), publication guard (317 files), Pagefind 198 pages. Earlier parts regenerated: no changes. Browser: 12 new/changed pages, 24 internal links and images resolve (including the A9 → 2.1 link); same prompt/reply/update-note counts in all locales; HE A9 at 375 px without overflow, number ranges read correctly. No book or appendix mentions.

## 2026-12-07 — Part 1 (ChatGPT basics, modules 1.1–1.10)
### Added
- Section S02 "AI Fundamentals for Designers": intro (Book, L34–L41, hero fig-003; phrases naming the book replaced by "this section", recorded in a source comment) and modules 1.1 Uploading your own materials, 1.2 ChatGPT API, 1.3 Illustrations in ChatGPT, 1.4 Uploading and processing images, 1.5 Charts and graphs, 1.6 Monitoring online resources, 1.7 Customising ChatGPT, 1.8 Conversations, 1.9 External plugins, in EN/HE/RU (draft; EN/HE translated from RU). Module 1.10 Prompt generators placed in S03 after 2.12 (`order: 100`). Alt text for fig-003–fig-022 in three languages.
- Update notes (checked 2026-12-07, with sources): files and images attach directly in chat, Projects (1.1, 1.4); the API code uses the retired `openai.ChatCompletion`/gpt-3.5, current SDK pattern and key safety (1.2); ChatGPT generates images natively since March 2025 (1.3); data analysis builds charts itself (1.5); no continuous background monitoring, ChatGPT search and scheduled tasks, RSS/Google Alerts (1.6); custom instructions, Memory, Projects (1.7, 1.8); plugins beta closed in 2024, custom GPTs scheduled to retire on 2026-12-11 in favour of the new plugin system (1.9).
- Generator: fenced code blocks, Markdown tables, prompts without a list marker, unlabelled AI replies, forced labels/list items, `order` in frontmatter. Styles for code blocks (always LTR; Hebrew string tokens isolated) and data tables.
### Tested
- `npm run build`: locale parity, publication guard, Pagefind 189 pages. Parts 2 and 10 regenerated with the extended generator: no changes. Browser: 33 new pages (3 locales) with all 34 image files served; HE pages at 375 px without horizontal overflow; HE JSON/CSV/Python code reads left to right; RU S03 lists 1.10 after 2.12. Book mentioned only in the footer (other hit: "bookcase").

## 2026-12-07 — Part 10 complete (modules 10.11–10.20)
### Added
- Modules 10.11 Light, 10.12 Composition, 10.13 Colour schemes, 10.14 Camera, 10.15 Style Tuner, 10.16 Text on illustrations, 10.17 Social-media design, 10.18 Logos and brand identity, 10.19 Mascots, 10.20 Ad creatives and banners, in EN/HE/RU (draft; EN/HE translated from RU). Heroes fig-116–fig-123 with alt text in three languages.
- Update notes (checked 2026-12-07, with sources): Midjourney Style Tuner (`/tune`) and its codes are legacy; use Style Reference (`--sref`) and personalisation (10.15). US Copyright Office, January 2025: prompts alone do not make a person the author; a fully generated image gets no copyright protection there (10.18).
- New blocks: camera vocabulary for interior and architectural shots (10.14); generators still make mistakes in lettering, especially non-Latin scripts and Hebrew, so add exact text in an editor (10.16).
### Tested
- `npm run build`: locale parity (32 modules × 3 locales), publication guard, Pagefind 159 pages. Browser: RU section lists 10.1…10.20 in order; HE 10.18 RTL with update note, pager and 0 broken images; RU 10.14 and HE 10.16 at 375 px without horizontal overflow. Book mentioned only in the footer.

## 2026-12-07 — Part 10, batch 1 (modules 10.1–10.10)
### Added
- Section S04 "Image generation": intro (Book, L6498–L6504, hero fig-091; "this part of the book" → "this section") and modules 10.1 Interfaces, 10.2 Text to image, 10.3 Style prompts, 10.4 Remix, 10.5 Collages, 10.6 Upscale, 10.7 Post-processing, 10.8 Midjourney parameters, 10.9 Saving and reusing a style, 10.10 Illustrations from photos, in EN/HE/RU (draft; EN/HE translated from RU). Figures fig-091–fig-115 with alt text in three languages; fig-099–fig-110 shown inline in 10.8.
- Dated update notes (checked 2026-12-07, with sources): Midjourney web app (Discord optional); DALL·E 3 replaced in ChatGPT by GPT-4o image generation (2025-03-25); `--v 4` and `--q` values legacy, V7 `--q` = 1/2/4; `--style 4a/4b/4c` codes legacy; seeds do not guarantee a style, use `--sref`; Gigapixel AI superseded by Topaz Gigapixel (2025-09-16); DeepArt offline since 2022.
- New blocks: living artists' names in style prompts (10.3), rights in source images (10.4), `--stylize`/`--chaos`/`--sref` (10.8), consent of people in photos (10.10).
- `UpdateNote` shows an icon, the check date and a source link; `.prompt-note` style for comments after a prompt.
### Fixed
- Markdown typography turned `--` into an en dash, which broke Midjourney flags in prompts; the generator now writes `--` as entities. Inline code reads left to right inside Hebrew text.
### Tested
- `npm run build`: locale parity (22 modules × 3 locales), publication guard, Pagefind 129 pages. Part 2 regenerated with the updated generator: no changes. Browser: HE 10.8 RTL with 13 figures, 0 broken images, LTR English prompts, update notes; flags render as `--v 4`; RU 10.9 at 375 px without horizontal overflow. Book mentioned only in the footer (other hits are generic: "illustrations for a book").

## 2026-12-07 — Part 2 complete (modules 2.2–2.12)
### Added
- Modules 2.2 Role prompts, 2.3 Dialogue prompts, 2.4 Meta-prompts, 2.5 Correction prompts, 2.6 Sequential prompts, 2.7 Ideal Final Result, 2.8 Turning a task into an algorithm, 2.9 Stating constraints, 2.10 Tone of Voice, 2.11 Copywriting frameworks, 2.12 Testing and correcting a prompt, in EN/HE/RU (draft; EN/HE translated from RU). Heroes fig-025–fig-033 (book order).
- New block in 2.7: origin of the IFR in TRIZ (Genrich Altshuller).
- Previous/next module navigation; `.ai-reply` style for short AI answers in worked dialogues.
- `tools/content/build_module.py` + `modules.json`: generator used for the book-based modules (reads the private extract; not part of the build).
### Tested
- `npm run build`: locale parity (12 modules × 3 locales, 43 UI keys), publication guard, 103 pages, Pagefind 99 pages. Browser: section list order 2.1…2.12 (2.10 after 2.9), HE dialogue page RTL with prompts and AI replies, pager links, RU copywriting page at 375 px without horizontal overflow. Book mentioned only in the footer (other hits are generic: "a character from a book", "writing a book").

## 2026-12-07 — Design v2 (icons, colour, figures)
### Added
- Lucide icons (`@lucide/astro`, ISC) via `Icon.astro`; an icon and a colour tone (clay, sage, ochre, sea, plum, olive; all AA) per section in `sections.json`.
- All 128 book figures as WebP in `src/assets/figures/` (5.3 MB); `Figure.astro` (responsive, localised alt, "AI-generated" caption); `figures.json` with alt text for 15 figures so far.
- Home hero with layered figures and a call to action; coloured section cards with blurbs.
- Section pages `/<lang>/<section>/` with a page band, an optional intro (`intros` collection) and the module list.
- Part 2 intro (Book, L448-L455, hero fig-023) in EN/HE/RU. Two phrases naming the book were changed to "this section" (site mentions the book only in the footer).
- Module 2.1 hero fig-024; module band with breadcrumb, icon kicker; numbered formula chips; restyled prompt card and AI answer.
### Changed
- Dark header and footer, new tokens; `DESIGN_SYSTEM.md` updated to v2.
### Tested
- `npm run build`: locale parity, publication guard, 70 pages, Pagefind 66 pages. Browser: RU/HE/EN home, section and module pages at 1280 px and 375 px, HE RTL, no horizontal overflow; book mentioned only in the footer.

## 2026-12-07 — Phase 3 started (owner decisions)
- Owner: the prototype is good but plain — add icons and colour, then fill the whole site.
- All 128 book figures approved for the site; standing approval to commit, push and deploy the noindex preview after each tested part; all chapters are transferred (B4).

## 2026-12-07 — Owner review of the prototype
### Decisions (owner)
- Remove the home intro sentence.
- The site mentions the book only in the footer. Book/New stays marked in the source (`data-origin`) but no label is shown on screen.
### Changed
- Removed `home.intro`; `site.description`, AI-answer label and the S20 title no longer mention the book; the "missing from the book" note in module 2.1 removed; `Block` no longer renders `SourceLabel`; labels removed from the design preview page.
- `CLAUDE.md` rule on Book/New marks updated.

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


## 2026-12-11 — AI sourcing chapter and footer author link

- Owner requested and approved publication: replace the home-page About card with AI sourcing/shopping; keep the author page and link it from the shared footer.
- Added S22 ai-shopping introductions in EN/HE/RU: materials, equivalent products, full-cost comparison, shops, service quotations and purchasing prompts. S20/about URL and source content preserved.
- Locale/publication guards and full static build passed; generated HTML verified for all three locales. Production deployment authorized in chat; publication verification recorded separately.


## 2026-12-11 — White footer author link

- Owner requested white instead of the inherited clay/red link colour. Footer links now use #fff in normal and visited states.
- Locale/publication guards and static build PASS. Publication requested via existing manual Pages workflow; no dependencies changed.


## 2026-12-11 — S22 procurement workshop expansion

- Owner requested at least12distinct examples/tasks; added24original practical lessons in EN/HE/RU (72MDXfiles),48copyableprompts perlocale, inputbriefs, independenttasks, checkcriteria and6workedcalculation examples.
- Covers product sourcing, quantities, whole packs, totalcost, customwork, lighting/bathroomcompatibility, samples, plants/irrigation, lifecycle/useditems, multicurrencyquotes, RFQs, schedules/logistics, supplierselection, estimateaudit, negotiation and receiving.
- All prices/rates are hypothetical labelled inputs; no invented liveoffers/suppliers/specifications. No AI API or purchasing automation added. Existingintro preserved; added four learningroutes. Footerwhite and authorroute retained.


## 2026-12-11 — Expanded exercises and SketchUp labs

- Owner requested at least12distinct examples/tasks in both sections. Preserved all original6exercise and3SketchUp lessons byte-for-byte perlocale. Added18practical project cases and12SketchUp labs in EN/HE/RU (90newMDXfiles). Totals24exercise lessons and15SketchUp lessons perlocale.
- New lessons include scenario, inputbrief, mainprompt, independenttask, deliverable, fourcriteria with0–2self-scoring, stretchprompt;3SketchUp labs add directEnglishimageprompts. Added6localized sectionguides and updated cardcounts via actualmodulecollections.
- No generatedoutput or completedproject invented; no subscription purchase, installation, AI API or paidgeneration executed. SketchUp source links checked against officialhelp2026-12-11; DesktopAddScene camera restrictions and geometrylimits explicit.
