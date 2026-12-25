import { LOCALES, LOCALE_LABELS, type Locale } from '@configs/i18n';
import { columnLinks, navigation, type NavColumn, type NavGroup, type NavItem } from '@static/navigation';
import { regionsOf } from '@static/locations';

/* ── Ścieżki i aktywna pozycja ── */

export const normalizePath = (p: string) => (p.length > 1 ? p.replace(/\/+$/, '') : p);

/** Wartość aria-current dla linku: 'page', gdy prowadzi do bieżącej strony. */
export const ariaCurrent = (pathname: string, href: string) =>
  normalizePath(href) === normalizePath(pathname) ? ('page' as const) : undefined;

const inSection = (path: string, href: string, home: string) => {
  const h = normalizePath(href);
  return h === path || (h !== home && path.startsWith(`${h}/`));
};

/** Wszystkie adresy, które „należą” do pozycji menu (hub + podstrony). */
export const hrefsOf = (item: NavItem): string[] => {
  if (item.type === 'link') return [item.href];
  if (item.type === 'dropdown') return [item.href, ...item.links.map((l) => l.href)];
  return [item.href, ...item.columns.flatMap((c) => [c.href, ...columnLinks(c).map((l) => l.href)])].filter(
    (h): h is string => !!h,
  );
};

/** Czy bieżąca strona leży w sekcji danej pozycji menu. */
export const isItemActive = (pathname: string, home: string, item: NavItem) => {
  const path = normalizePath(pathname);
  return hrefsOf(item).some((href) => inSection(path, href, home));
};

/* ── Kolumny mega menu ── */

/** Kolumna jako lista bloków: linki bez podgrupy + podgrupy. */
export const blocksOf = (col: NavColumn): NavGroup[] => [
  ...(col.links.length ? [{ title: '', display: col.display ?? 'list', links: col.links }] : []),
  ...(col.groups ?? []),
];

/** Liczba ścieżek siatki (kolumna `span: 2` zajmuje dwie). */
export const spanOf = (cols: NavColumn[]) => cols.reduce((n, c) => n + (c.span ?? 1), 0);

/** 0 → „01”. */
export const pad = (n: number) => String(n + 1).padStart(2, '0');

/* ── Języki ── */

export interface LanguageLink {
  code: Locale;
  label: string;
  href: string;
  current: boolean;
}

/** Odpowiednik bieżącej strony w każdym języku, a gdy go brak – strona główna danej wersji. */
export const languageLinks = (locale: Locale, alternates: Partial<Record<Locale, string>> = {}): LanguageLink[] =>
  LOCALES.map((code) => ({
    code,
    label: LOCALE_LABELS[code],
    href: alternates[code] ?? navigation[code].home,
    current: code === locale,
  }));

/* ── Dane menu dla innych widoków ── */

/** Pozycja mega menu danego typu – źródło list usług i specjalizacji poza nawigacją. */
export const megaItem = (locale: Locale, variant: 'services' | 'expertise') => {
  const item = navigation[locale].items.find((i) => i.type === 'mega' && i.variant === variant);
  if (!item || item.type !== 'mega') throw new Error(`Brak mega menu "${variant}" dla ${locale}`);
  return item;
};

/* ── Breadcrumbs ── */

export interface Crumb {
  label: string;
  href: string;
}

/** Wszystkie znane adresy serwisu z nazwami (z menu) – pierwsza nazwa wygrywa. */
const pageLabels = (locale: Locale, contactLabel: string) => {
  const nav = navigation[locale];
  const map = new Map<string, string>();
  const regions = new Map<string, Crumb>();
  const add = (href: string | undefined, label: string) => {
    if (href && label && !map.has(normalizePath(href))) map.set(normalizePath(href), label);
  };

  nav.items.forEach((item) => add(item.href, item.label));
  nav.items.forEach((item) => {
    if (item.type === 'dropdown') item.links.forEach((l) => add(l.href, l.label));
    if (item.type === 'mega')
      item.columns.forEach((c) => {
        add(c.href, c.title);
        columnLinks(c).forEach((l) => {
          add(l.href, l.label);
          if (!l.flag) return;
          // Miasta spoza menu (poziom nad dzielnicą) i ich regiony: region nie jest częścią adresu miasta.
          const country = normalizePath(l.href);
          regionsOf(l.flag, locale).forEach((region) =>
            region.cities.forEach((city) => {
              add(`${country}/${city.slug}`, city.label);
              regions.set(`${country}/${city.slug}`, { label: region.label, href: `${country}/${region.slug}` });
            }),
          );
        });
      });
  });
  add(nav.contact, contactLabel);
  return { labels: map, regions };
};

/** „moja-strona” → „Moja strona” – gdy adresu nie ma w menu. */
const humanize = (segment: string) => {
  const text = decodeURIComponent(segment).replace(/-/g, ' ');
  return text.charAt(0).toUpperCase() + text.slice(1);
};

/**
 * Ścieżka okruszków dla adresu: strona główna → kolejne poziomy adresu, które istnieją w menu → bieżąca strona.
 * `current` nadpisuje nazwę ostatniego elementu (np. nazwa case study). Na stronie głównej – pusta lista.
 */
export const breadcrumbTrail = (
  locale: Locale,
  pathname: string,
  { contactLabel, current }: { contactLabel: string; current?: string },
): Crumb[] => {
  const nav = navigation[locale];
  const home = normalizePath(nav.home);
  const path = normalizePath(pathname);
  if (path === home) return [];

  const { labels, regions } = pageLabels(locale, contactLabel);
  const homeLabel = nav.items.find((i) => i.id === 'home')?.label ?? labels.get(home) ?? 'Home';
  const base = home === '/' ? '' : home;
  const segments = path.slice(base.length).split('/').filter(Boolean);

  const trail: Crumb[] = [{ label: homeLabel, href: nav.home }];
  segments.forEach((segment, i) => {
    const href = `${base}/${segments.slice(0, i + 1).join('/')}`;
    const isLast = i === segments.length - 1;
    const label = isLast ? (current ?? labels.get(href) ?? humanize(segment)) : labels.get(href);
    const region = regions.get(href);
    if (region) trail.push(region);
    if (label) trail.push({ label, href });
  });
  return trail;
};
