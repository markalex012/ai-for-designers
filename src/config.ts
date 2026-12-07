/**
 * Site-wide preview mode (owner decision 2026-12-07).
 * While true, every page carries <meta name="robots" content="noindex, nofollow">,
 * so search engines do not index the prototype. Set to false only with owner approval
 * for the public launch (Phase 6).
 *
 * A robots.txt would not help: GitHub Pages project sites live under /ai-for-designers/,
 * and crawlers only read robots.txt at the domain root.
 */
export const PREVIEW = true;
