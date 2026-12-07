// Fails the build if UI strings or section titles are missing in any locale (handover §3: full parity).
import { readFileSync, readdirSync } from 'node:fs';

const LOCALES = ['en', 'he', 'ru'];
const errors = [];

const dicts = Object.fromEntries(
  LOCALES.map((l) => [l, JSON.parse(readFileSync(new URL(`../src/i18n/${l}.json`, import.meta.url), 'utf8'))]),
);
const allKeys = new Set(LOCALES.flatMap((l) => Object.keys(dicts[l])));
for (const key of allKeys) {
  for (const l of LOCALES) {
    const v = dicts[l][key];
    if (typeof v !== 'string' || v.trim() === '') errors.push(`UI string "${key}" missing or empty in ${l}.json`);
  }
}

const sections = JSON.parse(readFileSync(new URL('../src/data/sections.json', import.meta.url), 'utf8'));
for (const s of sections) {
  for (const l of LOCALES) {
    if (!s.title?.[l]?.trim()) errors.push(`Section ${s.id} has no ${l} title`);
    if (!s.blurb?.[l]?.trim()) errors.push(`Section ${s.id} has no ${l} blurb`);
  }
}

const glossary = JSON.parse(readFileSync(new URL('../src/data/glossary.json', import.meta.url), 'utf8'));
const ids = new Set();
for (const g of glossary) {
  if (ids.has(g.id)) errors.push(`Glossary id "${g.id}" is duplicated`);
  ids.add(g.id);
  for (const l of LOCALES) {
    if (!g.term?.[l]?.trim()) errors.push(`Glossary "${g.id}" has no ${l} term`);
    if (!g.definition?.[l]?.trim()) errors.push(`Glossary "${g.id}" has no ${l} definition`);
  }
}

// Modules: the same <section>/<slug> file with the same `id` must exist in every locale.
const modRoot = new URL('../src/content/modules/', import.meta.url);
const listModules = (l) => {
  try {
    return readdirSync(new URL(`${l}/`, modRoot), { recursive: true })
      .map(String).map((f) => f.replaceAll('\\', '/')).filter((f) => /\.mdx?$/.test(f));
  } catch { return []; }
};
const modIds = (l, f) => readFileSync(new URL(`${l}/${f}`, modRoot), 'utf8').match(/^id:\s*"?([^"\n]+)"?/m)?.[1];
const modFiles = new Set(LOCALES.flatMap(listModules));
for (const f of modFiles) {
  const ids = new Set();
  for (const l of LOCALES) {
    if (!listModules(l).includes(f)) { errors.push(`Module ${f} missing in ${l}`); continue; }
    ids.add(modIds(l, f));
  }
  if (ids.size > 1) errors.push(`Module ${f} has different ids across locales: ${[...ids].join(', ')}`);
}

if (errors.length) {
  console.error(`Locale parity check failed (${errors.length}):\n- ` + errors.join('\n- '));
  process.exit(1);
}
console.log(`Locale parity OK: ${allKeys.size} UI keys, ${sections.length} sections, ${glossary.length} glossary terms, ${modFiles.size} modules × ${LOCALES.length} locales.`);
