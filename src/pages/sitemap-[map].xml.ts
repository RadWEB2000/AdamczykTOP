import type { APIRoute, GetStaticPaths } from 'astro';
import { LOCALES, type Locale } from '@configs/i18n';
import { normalizePath } from '@funcs/nav-context';
import { sitePages, type SitePage } from '@funcs/site-pages';
import { casesHref, caseSlugs } from '@static/case-studies';
import { navigation } from '@static/navigation';

const sections = ['services', 'expertise', 'locations', 'pages', 'cases'] as const;
type Section = (typeof sections)[number];
const filenames: Record<Locale, Record<Section, string>> = {
  pl: { services: 'uslugi', expertise: 'specjalizacje', locations: 'lokalizacje', pages: 'podstrony', cases: 'case-studies' },
  en: { services: 'services', expertise: 'expertise', locations: 'locations', pages: 'pages', cases: 'case-studies' },
  es: { services: 'servicios', expertise: 'especialidades', locations: 'ubicaciones', pages: 'paginas', cases: 'casos-de-exito' },
};

function sectionFor(page: SitePage): Section {
  switch (page.kind) {
    case 'services':
    case 'service':
    case 'subservice':
      return 'services';
    case 'expertise':
      return 'expertise';
    case 'group':
      return page.group === 'locations' ? 'locations' : 'expertise';
    case 'topic':
      return page.topic === 'country' || page.topic === 'city' ? 'locations' : 'expertise';
    case 'region':
    case 'district':
      return 'locations';
    case 'about':
    case 'contact':
    case 'calculator':
    case 'blog':
    case 'post':
      return 'pages';
  }
}

type Entry = { path: string; lastmod?: string };
type Props = { index: boolean; entries: Entry[] };

export const getStaticPaths = (async () => {
  const routes: { params: { map: string }; props: Props }[] = [];
  const allMaps: Entry[] = [];

  for (const locale of LOCALES) {
    const cases = normalizePath(casesHref(locale));
    const groups: Record<Section, Entry[]> = {
      services: [],
      expertise: [],
      locations: [],
      pages: [{ path: navigation[locale].home }],
      cases: [{ path: cases }, ...caseSlugs().map((slug) => ({ path: `${cases}/${slug}` }))],
    };

    for (const page of await sitePages(locale)) {
      const entry: Entry = { path: normalizePath(page.path) };
      if (page.kind === 'post') {
        const { updated, date } = page.entry.data;
        entry.lastmod = (updated ?? date).toISOString().slice(0, 10);
      }
      groups[sectionFor(page)].push(entry);
    }

    const maps: Entry[] = [];
    for (const section of sections) {
      const entries = groups[section];
      if (!entries.length) continue;
      const map = `${locale}-${filenames[locale][section]}`;
      routes.push({ params: { map }, props: { index: false, entries } });
      maps.push({ path: `/sitemap-${map}.xml` });
    }
    routes.push({ params: { map: locale }, props: { index: true, entries: maps } });
    allMaps.push(...maps);
  }

  // Zachowaj poprzedni adres indeksu. Google wymaga bezpośrednich odnośników do map URL.
  routes.push({ params: { map: 'index' }, props: { index: true, entries: allMaps } });
  return routes;
}) satisfies GetStaticPaths;

export const GET: APIRoute<Props> = ({ props: { index, entries }, site }) => {
  const root = index ? 'sitemapindex' : 'urlset';
  const tag = index ? 'sitemap' : 'url';
  const items = entries.map(({ path, lastmod }) => {
    const loc = new URL(path, site).href.replaceAll('&', '&amp;').replaceAll("'", '&apos;');
    const modified = lastmod ? `<lastmod>${lastmod}</lastmod>` : '';
    return `  <${tag}><loc>${loc}</loc>${modified}</${tag}>`;
  });
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<${root} xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${items.join('\n')}
</${root}>
`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
