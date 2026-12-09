// Build-time aggregation for the cross-cutting sections (S16 Prompt Library, S21 Updates):
// reads the MDX source of modules and section intros and extracts <Prompt> and <UpdateNote> blocks.
// Nothing new is written here: every item links back to the module it came from.
import { getCollection } from 'astro:content';
import sections from '../data/sections.json';
import type { Locale } from '../i18n/locales';

export interface Source {
  section: string; // section slug
  path: string; // site path without locale: "<section>/<slug>" or "<section>"
  id?: string; // module id ("8.1"); absent for section intros
  title: string; // module title or section title
}
export interface Note extends Source { checked?: string; source?: string; paras: string[] }
export interface PromptItem extends Source { label?: string; ltr: boolean; paras: string[] }

const ENTITIES: Record<string, string> = { '&#123;': '{', '&#125;': '}', '&lt;': '<', '&gt;': '>', '&#45;': '-', '&amp;': '&', '&quot;': '"' };

/** MDX fragment → plain paragraphs (tags, emphasis and escapes removed). */
export function plain(src: string): string[] {
  return src
    .replace(/<[^>]+>/g, '')
    .replace(/&#?\w+;/g, (m) => ENTITIES[m] ?? m)
    .replace(/\*\*|__/g, '')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);
}

const attr = (attrs: string, name: string) => attrs.match(new RegExp(`${name}="([^"]*)"`))?.[1];
const sectionIndex = (slug: string) => sections.findIndex((s) => s.slug === slug);
const num = (id = '') => id.split('.').map((x) => (/^\d+$/.test(x) ? Number(x) : 1000 + x.charCodeAt(0)));

async function sources(locale: Locale) {
  const modules = (await getCollection('modules')).filter((m) => m.id.startsWith(`${locale}/`));
  const intros = (await getCollection('intros')).filter((i) => i.id.startsWith(`${locale}/`));
  const list: (Source & { body: string; order: number })[] = [
    ...intros.map((i) => {
      const s = sections.find((x) => x.slug === i.data.section)!;
      return { section: s.slug, path: s.slug, title: s.title[locale], body: i.body ?? '', order: -1 };
    }),
    ...modules.map((m) => ({
      section: m.data.section,
      path: m.id.split('/').slice(1).join('/'),
      id: m.data.id,
      title: m.data.title,
      body: m.body ?? '',
      order: m.data.order ?? 0,
    })),
  ];
  // Course order: section order, then intro first, then module order / id.
  return list.sort((a, b) => {
    const s = sectionIndex(a.section) - sectionIndex(b.section);
    if (s || a.order !== b.order) return s || a.order - b.order;
    const x = num(a.id), y = num(b.id);
    return x[0] - y[0] || (x[1] ?? 0) - (y[1] ?? 0);
  });
}

export async function updateNotes(locale: Locale): Promise<Note[]> {
  const out: Note[] = [];
  for (const { body, order, ...src } of await sources(locale)) {
    for (const m of body.matchAll(/<UpdateNote([^>]*)>([\s\S]*?)<\/UpdateNote>/g)) {
      out.push({ ...src, checked: attr(m[1], 'checked'), source: attr(m[1], 'source'), paras: plain(m[2]) });
    }
  }
  return out;
}

export async function prompts(locale: Locale): Promise<PromptItem[]> {
  const out: PromptItem[] = [];
  for (const { body, order, ...src } of await sources(locale)) {
    for (const m of body.matchAll(/<Prompt(\s[^>]*)?>([\s\S]*?)<\/Prompt>/g)) {
      const attrs = m[1] ?? '';
      const paras = plain(m[2]);
      if (paras.length) out.push({ ...src, label: attr(attrs, 'label'), ltr: /\bltr\b/.test(attrs.replace(/"[^"]*"/g, '')), paras });
    }
  }
  return out;
}
