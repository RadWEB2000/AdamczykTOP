import { getCollection, getEntry, type CollectionEntry } from 'astro:content';
import { LOCALES, type Locale } from '@configs/i18n';
import { navigation, platformsFor, type FlagCode, type NavColumn, type NavLink } from '@static/navigation';
import type { ClientType, CountryKey, ActionKey } from '@static/case-studies';
import type { GroupKind, TopicKind } from '@static/pages/landing';
import { BLOG_CATEGORIES, type BlogCategory } from '@static/pages/blog';
import { megaItem, normalizePath } from '@funcs/nav-context';
import { citiesOf, regionsOf } from '@static/locations';

/*
 * Rejestr stron generowanych z danych (trasa [...path] w każdym języku):
 * usługi, podusługi, specjalizacje (branże, typy biznesu, państwa, miasta, platformy, technologie),
 * blog (lista, kategorie, wpisy), kontakt, kalkulator.
 *
 * Każda strona ma `key` niezależny od języka – po nim łączone są wersje językowe (hreflang, przełącznik).
 * Nowa pozycja w menu = nowa strona, bez dotykania tras.
 */

/** Dopasowanie projektów z @static/case-studies do strony (sekcja „Powiązane case studies”). */
export type CaseMatch =
  | { by: 'client'; value: ClientType }
  | { by: 'country'; value: CountryKey }
  | { by: 'city'; cityId: string }
  | { by: 'action'; values: ActionKey[] }
  | { by: 'platform'; value: string };

interface Base {
  key: string;
  path: string;
  /** Nazwa strony (H1 / okruszki). */
  title: string;
}

export type SitePage = Base &
  (
    | { kind: 'about' }
    | { kind: 'services' }
    | { kind: 'service'; column: NavColumn; index: number; match: CaseMatch; actions: ActionKey[] }
    | { kind: 'subservice'; link: NavLink; column: NavColumn; index: number; sub: number; match: CaseMatch; actions: ActionKey[] }
    | { kind: 'expertise' }
    | { kind: 'group'; group: GroupKind }
    | { kind: 'topic'; topic: TopicKind; flag?: FlagCode; match?: CaseMatch; cityId?: string; country?: FlagCode; slug?: string }
    | { kind: 'region'; regionId: string; country: FlagCode; countryPath: string }
    | { kind: 'district'; cityId: string; cityLabel: string; cityPath: string }
    | { kind: 'blog'; category?: BlogCategory }
    | { kind: 'post'; entry: CollectionEntry<'blog'> }
    | { kind: 'contact' }
    | { kind: 'calculator' }
  );

/** Hub usług → działania z case studies (do sekcji powiązanych projektów). Kolejność = kolumny menu. */
const SERVICE_ACTIONS: ActionKey[][] = [
  ['audit'],
  ['local', 'international', 'ai'],
  ['technical', 'speed', 'schema', 'migration'],
  ['content'],
  ['links'],
];

/** Podusługi → działania (kolejność = linki w kolumnie menu). Wpisy bloga i case studies łączą się po nich. */
export const SUB_ACTIONS: ActionKey[][][] = [
  [['audit'], ['audit', 'technical'], ['audit'], ['audit'], ['audit']],
  [['ecommerce'], ['local'], ['international'], ['ai']],
  [['migration'], ['speed'], ['schema'], ['technical']],
  [['content'], ['content'], ['content', 'ecommerce'], ['content']],
  [['links'], ['links'], ['links']],
];

/**
 * Usługi „z innych działek”, które działają w parze (klucze stron: service:<hub>:<podusługa>).
 * Np. dane strukturalne ↔ AI SEO / GEO, SEO lokalne, e-commerce, audyt techniczny.
 */
export const CROSS_SERVICES: Record<string, string[]> = {
  'service:0:0': ['service:2:3', 'service:3:0', 'service:1:3'],
  'service:0:1': ['service:2:1', 'service:2:0', 'service:2:2'],
  'service:0:2': ['service:3:0', 'service:4:0', 'service:1:3'],
  'service:0:3': ['service:2:1', 'service:0:1'],
  'service:0:4': ['service:0:0', 'service:3:0'],
  'service:1:0': ['service:3:2', 'service:2:2', 'service:2:1'],
  'service:1:1': ['service:2:2', 'service:4:0', 'service:3:1'],
  'service:1:2': ['service:2:0', 'service:3:1', 'service:4:0'],
  'service:1:3': ['service:2:2', 'service:3:0', 'service:3:3'],
  'service:2:0': ['service:0:1', 'service:4:1', 'service:2:3'],
  'service:2:1': ['service:0:1', 'service:1:0', 'service:2:3'],
  'service:2:2': ['service:1:3', 'service:1:1', 'service:1:0', 'service:0:1'],
  'service:2:3': ['service:0:1', 'service:3:3'],
  'service:3:0': ['service:0:2', 'service:1:3', 'service:4:0'],
  'service:3:1': ['service:3:0', 'service:1:3', 'service:2:2'],
  'service:3:2': ['service:1:0', 'service:2:2'],
  'service:3:3': ['service:0:0', 'service:1:3'],
  'service:4:0': ['service:3:1', 'service:0:2'],
  'service:4:1': ['service:2:0', 'service:4:2'],
  'service:4:2': ['service:0:0', 'service:4:1'],
};

/** Typy biznesu w menu → typ klienta case studies (ta sama kolejność). */
const BUSINESS_TYPES: ClientType[] = ['ecommerce', 'local', 'b2b', 'personal'];

const slugOf = (href: string) => normalizePath(href).split('/').pop() ?? '';

export async function sitePages(locale: Locale): Promise<SitePage[]> {
  const nav = navigation[locale];
  const pages: SitePage[] = [];

  const about = nav.items.find((item) => item.id === 'about');
  if (about) pages.push({ kind: 'about', key: 'about', path: about.href, title: about.label });

  /* ── Usługi ── */
  const services = megaItem(locale, 'services');
  pages.push({ kind: 'services', key: 'services', path: services.href, title: services.label });
  services.columns.forEach((column, index) => {
    const actions = SERVICE_ACTIONS[index] ?? [];
    const match: CaseMatch = { by: 'action', values: actions };
    if (column.href) pages.push({ kind: 'service', key: `service:${index}`, path: column.href, title: column.title, column, index, match, actions });
    column.links.forEach((link, i) => {
      const subActions = SUB_ACTIONS[index]?.[i] ?? actions;
      pages.push({
        kind: 'subservice',
        key: `service:${index}:${i}`,
        path: link.href,
        title: link.label,
        link,
        column,
        index,
        sub: i,
        actions: subActions,
        match: { by: 'action', values: subActions },
      });
    });
  });

  /* ── Specjalizacje ── (kolumny: 0 – branże + typy biznesu, 1 – lokalizacje, 2 – platformy i technologie) */
  const expertise = megaItem(locale, 'expertise');
  pages.push({ kind: 'expertise', key: 'expertise', path: expertise.href, title: expertise.label });
  const [industriesCol, locationsCol, techCol] = expertise.columns;

  if (industriesCol.href) pages.push({ kind: 'group', group: 'industries', key: 'group:industries', path: industriesCol.href, title: industriesCol.title });
  industriesCol.links.forEach((link, i) =>
    pages.push({ kind: 'topic', topic: 'industry', key: `industry:${i}`, path: link.href, title: link.label }),
  );

  const businessGroup = industriesCol.groups?.[0];
  if (businessGroup?.href) pages.push({ kind: 'group', group: 'business', key: 'group:business', path: businessGroup.href, title: businessGroup.title });
  businessGroup?.links.forEach((link, i) =>
    pages.push({
      kind: 'topic',
      topic: 'business',
      key: `business:${BUSINESS_TYPES[i]}`,
      path: link.href,
      title: link.label,
      match: { by: 'client', value: BUSINESS_TYPES[i] },
    }),
  );

  if (locationsCol.href) pages.push({ kind: 'group', group: 'locations', key: 'group:locations', path: locationsCol.href, title: locationsCol.title });
  const [countries] = locationsCol.groups ?? [];
  countries?.links.forEach((link) =>
    pages.push({
      kind: 'topic',
      topic: 'country',
      key: `country:${link.flag}`,
      path: link.href,
      title: link.label,
      flag: link.flag,
      match: link.flag ? { by: 'country', value: link.flag } : undefined,
    }),
  );
  /* Miasta: każde miasto każdego kraju, pod adresem strony kraju (np. /specjalizacje/lokalizacje/polska/warszawa). */
  countries?.links.forEach((country) => {
    if (!country.flag) return;
    citiesOf(country.flag, locale).forEach((city) =>
      pages.push({
        kind: 'topic',
        topic: 'city',
        key: `city:${city.id}`,
        path: `${normalizePath(country.href)}/${city.slug}`,
        title: city.label,
        cityId: city.id,
        country: country.flag,
        match: { by: 'city', cityId: city.id },
      }),
    );
  });

  /* Regiony: obok miast, pod adresem kraju (np. /specjalizacje/lokalizacje/polska/wojewodztwo-mazowieckie). */
  countries?.links.forEach(({ flag, href }) => {
    if (!flag) return;
    const countryPath = normalizePath(href);
    regionsOf(flag, locale).forEach((region) =>
      pages.push({
        kind: 'region',
        key: `region:${flag}:${region.id}`,
        path: `${countryPath}/${region.slug}`,
        title: region.label,
        regionId: region.id,
        country: flag,
        countryPath,
      }),
    );
  });

  /* Dzielnice: pliki z polem `title` w katalogu miasta (np. pages/pl/specjalizacje/lokalizacje/polska/warszawa/mokotow.md). */
  const home = normalizePath(nav.home);
  const cityPages = new Map(pages.flatMap((p) => (p.kind === 'topic' && p.cityId ? [[p.path, { id: p.cityId, label: p.title }] as const] : [])));
  const districts = await getCollection('pages', (e) => e.id.startsWith(`${locale}/`) && !!e.data.title);
  districts.forEach((entry) => {
    const path = `${home === '/' ? '' : home}/${entry.id.slice(locale.length + 1)}`;
    const cut = path.lastIndexOf('/');
    const cityPath = path.slice(0, cut);
    const city = cityPages.get(cityPath);
    if (!city) return;
    pages.push({
      kind: 'district',
      key: `district:${city.id}:${path.slice(cut + 1)}`,
      path,
      title: entry.data.title!,
      cityId: city.id,
      cityLabel: city.label,
      cityPath,
    });
  });

  if (techCol.href) {
    pages.push({ kind: 'group', group: 'technologies', key: 'group:technologies', path: techCol.href, title: techCol.title });
    platformsFor(locale).forEach((p) =>
      pages.push({
        kind: 'topic',
        topic: p.kind === 'platform' ? 'platform' : 'tech',
        key: `platform:${p.slug}`,
        path: `${techCol.href}/${p.slug}`,
        title: p.label,
        slug: p.slug,
        match: { by: 'platform', value: p.slug },
      }),
    );
  }

  /* ── Kalkulator, kontakt ── */
  const calculators = nav.items.find((i) => i.id === 'calculators');
  if (calculators) pages.push({ kind: 'calculator', key: 'calculator', path: calculators.href, title: calculators.label });
  pages.push({ kind: 'contact', key: 'contact', path: nav.contact, title: '' });

  /* ── Blog ── */
  const blog = nav.items.find((i) => i.id === 'blog');
  if (blog && blog.type === 'dropdown') {
    pages.push({ kind: 'blog', key: 'blog', path: blog.href, title: blog.label });
    BLOG_CATEGORIES.forEach((category, i) => {
      const link = blog.links[i];
      if (link) pages.push({ kind: 'blog', category, key: `blog:${category}`, path: link.href, title: link.label });
    });

    const posts = await getCollection('blog', (e) => e.id.startsWith(`${locale}/`) && !e.data.draft);
    posts.forEach((entry) =>
      pages.push({
        kind: 'post',
        key: `post:${entry.data.translationKey}`,
        path: `${normalizePath(blog.href)}/${entry.id.slice(locale.length + 1)}`,
        title: entry.data.title,
        entry,
      }),
    );
  }

  // Dwie strony pod jednym adresem (np. wpis o slugu kategorii) – błąd danych, lepiej wykryć przy buildzie.
  const seen = new Set<string>();
  pages.forEach((p) => {
    const path = normalizePath(p.path);
    if (seen.has(path)) throw new Error(`Zduplikowany adres strony: ${path} (${locale})`);
    seen.add(path);
  });

  return pages;
}

/** Dodatkowa treść strony z kolekcji `pages` (pages/<język>/<adres bez prefiksu języka>.md) – albo undefined. */
export async function pageEntry(locale: Locale, path: string) {
  const home = normalizePath(navigation[locale].home);
  const rest = normalizePath(path).slice(home === '/' ? 1 : home.length + 1);
  return getEntry('pages', `${locale}/${rest}`);
}

/** Dzielnice miasta, które mają stronę – alfabetycznie. */
export async function districtTiles(locale: Locale, cityPath: string) {
  const home = normalizePath(navigation[locale].home);
  const dir = `${locale}${home === '/' ? cityPath : cityPath.slice(home.length)}/`;
  const entries = await getCollection('pages', (e) => e.id.startsWith(dir) && !e.id.slice(dir.length).includes('/') && !!e.data.title);
  return entries
    .map((e) => ({ label: e.data.title!, href: `${cityPath}/${e.id.slice(dir.length)}` }))
    .sort((a, b) => a.label.localeCompare(b.label, locale));
}

/** Wpisy bloga danego języka – od najnowszego. */
export async function blogPosts(locale: Locale) {
  const posts = await getCollection('blog', (e) => e.id.startsWith(`${locale}/`) && !e.data.draft);
  return posts.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

/** getStaticPaths dla trasy [...path] danego języka: parametr = adres bez prefiksu języka. */
export async function staticPathsFor(locale: Locale) {
  const all = await Promise.all(LOCALES.map(async (l) => [l, await sitePages(l)] as const));
  const byKey = new Map<string, Partial<Record<Locale, string>>>();
  all.forEach(([l, pages]) =>
    pages.forEach((p) => byKey.set(p.key, { ...byKey.get(p.key), [l]: normalizePath(p.path) })),
  );

  const home = normalizePath(navigation[locale].home);
  const prefix = home === '/' ? '/' : `${home}/`;
  const pages = all.find(([l]) => l === locale)?.[1] ?? [];

  return pages.map((page) => ({
    params: { path: normalizePath(page.path).slice(prefix.length) },
    props: { page, alternates: byKey.get(page.key) ?? {} },
  }));
}

/** Działanie z case study → strona usługi, która je opisuje (klucz strony: service:<hub> albo service:<hub>:<podusługa>). */
export const ACTION_PAGES: Record<ActionKey, string> = {
  audit: 'service:0:0',
  technical: 'service:2',
  speed: 'service:2:1',
  schema: 'service:2:2',
  migration: 'service:2:0',
  content: 'service:3',
  links: 'service:4',
  local: 'service:1:1',
  international: 'service:1:2',
  ecommerce: 'service:1:0',
  ai: 'service:1:3',
};
