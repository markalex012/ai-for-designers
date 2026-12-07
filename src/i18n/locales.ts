import en from './en.json';
import he from './he.json';
import ru from './ru.json';

export const LOCALES = ['en', 'he', 'ru'] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = 'en';

export const LOCALE_META: Record<Locale, { dir: 'ltr' | 'rtl'; label: string; hreflang: string }> = {
  en: { dir: 'ltr', label: 'English', hreflang: 'en' },
  he: { dir: 'rtl', label: 'עברית', hreflang: 'he' },
  ru: { dir: 'ltr', label: 'Русский', hreflang: 'ru' },
};

const DICTS: Record<Locale, Record<string, string>> = { en, he, ru };

export function isLocale(value: string | undefined): value is Locale {
  return !!value && (LOCALES as readonly string[]).includes(value);
}

/** UI string lookup. Missing keys are caught at build time by scripts/check-locales.mjs. */
export function t(locale: Locale, key: string): string {
  const value = DICTS[locale][key];
  if (value === undefined) throw new Error(`Missing UI string "${key}" for locale "${locale}"`);
  return value;
}

/** Build a site URL that respects the configured base path. */
export function href(locale: Locale, path = ''): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const clean = path.replace(/^\/|\/$/g, '');
  return `${base}/${locale}/${clean ? clean + '/' : ''}`;
}

/** Same page in another locale: swap the locale segment of the current path. */
export function switchLocale(pathname: string, target: Locale): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const rest = pathname.startsWith(base) ? pathname.slice(base.length) : pathname;
  const parts = rest.split('/').filter(Boolean);
  if (parts.length && isLocale(parts[0])) parts.shift();
  return `${base}/${target}/${parts.length ? parts.join('/') + '/' : ''}`;
}
