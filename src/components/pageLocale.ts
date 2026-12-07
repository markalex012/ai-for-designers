import { isLocale, DEFAULT_LOCALE, type Locale } from '../i18n/locales';

/** Locale of the page being rendered, for components used inside MDX (they get no locale prop). */
export function pageLocale(params: Record<string, string | undefined>): Locale {
  return isLocale(params.lang) ? params.lang : DEFAULT_LOCALE;
}
