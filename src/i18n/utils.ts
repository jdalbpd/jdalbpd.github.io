import { getRelativeLocaleUrl } from 'astro:i18n';
import { en, type Dictionary } from './en';
import { it } from './it';

export const locales = ['en', 'it'] as const;
export type Locale = (typeof locales)[number];

const dictionaries: Record<Locale, Dictionary> = { en, it };

export function getLocale(current: string | undefined): Locale {
  return current === 'it' ? 'it' : 'en';
}

export function useTranslations(locale: Locale): Dictionary {
  return dictionaries[locale];
}

/** Current path without the locale prefix or slashes: "/it/about/" -> "about". */
export function getRoute(pathname: string): string {
  return pathname.replace(/^\/it(?=\/|$)/, '').replace(/^\/+|\/+$/g, '');
}

export function localizedUrl(locale: Locale, route = ''): string {
  return getRelativeLocaleUrl(locale, route);
}

export function getNavLinks(locale: Locale, currentRoute: string) {
  const { nav } = useTranslations(locale);
  return [
    { key: 'work', label: nav.work, route: 'case-studies' },
    { key: 'ideas', label: nav.ideas, route: 'ideas' },
    { key: 'about', label: nav.about, route: 'about' },
  ].map(({ key, label, route }) => ({
    key,
    label,
    href: localizedUrl(locale, route),
    current: currentRoute === route || currentRoute.startsWith(`${route}/`),
  }));
}

export function getLanguageLinks(current: Locale, route: string) {
  return locales.map((locale) => ({
    locale,
    label: locale.toUpperCase(),
    name: locale === 'en' ? 'English' : 'Italiano',
    href: localizedUrl(locale, route),
    current: locale === current,
  }));
}
