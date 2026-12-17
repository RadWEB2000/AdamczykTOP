import type { ImageMetadata } from 'astro';
import type { Locale } from '@configs/i18n';
import { navigation } from '@static/navigation';
import bearWrap from '@img/projects/bear-wrap.webp';
import centrumZoliborz from '@img/projects/centrumzoliborz.webp';
import gremiPersonal from '@img/projects/gremi-personal.webp';
import queenopolis from '@img/projects/queenopolis.webp';

/*
 * Case studies – jedno źródło dla strony głównej i listy /case-studies (PL / EN / ES).
 *
 * Wpisane są wyłącznie fakty: nazwa, działalność, miejsce, kraj, język strony, zrzut.
 * TODO (uzupełnić prawdziwymi danymi – NIE wymyślać):
 *   - `actions` – zrealizowane działania (filtr „Działania” + tagi na kartach),
 *   - `results` – wyniki (ruch, frazy, zapytania) z prawdziwych raportów,
 *   - `url`     – adres strony klienta (link „Odwiedź stronę” na podstronie projektu),
 * Pełny opis projektu: Markdown w src/content/case-studies/<język>/<slug>.md (kolekcja `caseStudies`).
 *   - `client`, `industry` – przypisane na podstawie działalności firmy: do potwierdzenia.
 */

type Labels<K extends string> = Record<K, Record<Locale, string>>;

/* ───────────── Słowniki filtrów (kolejność = kolejność opcji) ───────────── */

/** Typ klienta – zgodny z „Typami biznesu” w menu Specjalizacje. */
export type ClientType = 'ecommerce' | 'local' | 'b2b' | 'personal';
export const CLIENT_LABELS: Labels<ClientType> = {
    ecommerce: { pl: 'Sklep internetowy', en: 'Online store', es: 'Tienda online' },
    local: { pl: 'Firma usługowa i lokalna', en: 'Local & service business', es: 'Negocio local y de servicios' },
    b2b: { pl: 'B2B', en: 'B2B', es: 'B2B' },
    personal: { pl: 'Marka osobista', en: 'Personal brand', es: 'Marca personal' },
};

export type IndustryKey = 'automotive' | 'workspace' | 'pets' | 'hr';
export const INDUSTRY_LABELS: Labels<IndustryKey> = {
    automotive: { pl: 'Motoryzacja', en: 'Automotive', es: 'Automoción' },
    workspace: { pl: 'Wynajem przestrzeni', en: 'Workspace rental', es: 'Alquiler de espacios' },
    pets: { pl: 'Zwierzęta', en: 'Pets', es: 'Mascotas' },
    hr: { pl: 'HR i rekrutacja', en: 'HR & recruitment', es: 'RR. HH. y selección' },
};

export type LanguageKey = 'pl' | 'en' | 'es' | 'ro' | 'de';
export const LANGUAGE_LABELS: Labels<LanguageKey> = {
    pl: { pl: 'Polski', en: 'Polish', es: 'Polaco' },
    en: { pl: 'Angielski', en: 'English', es: 'Inglés' },
    es: { pl: 'Hiszpański', en: 'Spanish', es: 'Español' },
    ro: { pl: 'Rumuński', en: 'Romanian', es: 'Rumano' },
    de: { pl: 'Niemiecki', en: 'German', es: 'Alemán' },
};

export type CountryKey = 'pl' | 'es' | 'us' | 'ro';
export const COUNTRY_LABELS: Labels<CountryKey> = {
    pl: { pl: 'Polska', en: 'Poland', es: 'Polonia' },
    es: { pl: 'Hiszpania', en: 'Spain', es: 'España' },
    us: { pl: 'USA', en: 'United States', es: 'Estados Unidos' },
    ro: { pl: 'Rumunia', en: 'Romania', es: 'Rumanía' },
};

/** Zrealizowane działania – odpowiadają usługom z menu „Usługi”. */
export type ActionKey =
    | 'audit'
    | 'technical'
    | 'speed'
    | 'schema'
    | 'migration'
    | 'content'
    | 'links'
    | 'local'
    | 'international'
    | 'ecommerce'
    | 'ai';
export const ACTION_LABELS: Labels<ActionKey> = {
    audit: { pl: 'Audyt SEO', en: 'SEO audit', es: 'Auditoría SEO' },
    technical: { pl: 'SEO techniczne', en: 'Technical SEO', es: 'SEO técnico' },
    speed: { pl: 'Core Web Vitals', en: 'Core Web Vitals', es: 'Core Web Vitals' },
    schema: { pl: 'Dane strukturalne', en: 'Structured data', es: 'Datos estructurados' },
    migration: { pl: 'Migracja strony', en: 'Website migration', es: 'Migración web' },
    content: { pl: 'Treści i copywriting', en: 'Content & copywriting', es: 'Contenidos y redacción' },
    links: { pl: 'Link building', en: 'Link building', es: 'Link building' },
    local: { pl: 'SEO lokalne', en: 'Local SEO', es: 'SEO local' },
    international: { pl: 'SEO międzynarodowe', en: 'International SEO', es: 'SEO internacional' },
    ecommerce: { pl: 'SEO e-commerce', en: 'E-commerce SEO', es: 'SEO para e-commerce' },
    ai: { pl: 'AI SEO / GEO', en: 'AI SEO / GEO', es: 'SEO para IA / GEO' },
};

/* ───────────── Projekty ───────────── */

export interface CaseResult {
    value: string;
    label: Record<Locale, string>;
}

export interface CaseStudy {
    slug: string;
    name: string;
    image: ImageMetadata;
    /** Czym zajmuje się firma – opis na karcie. */
    activity: Record<Locale, string>;
    place: Record<Locale, string>;
    client: ClientType;
    industry: IndustryKey;
    /** Język(i) strony klienta. */
    languages: LanguageKey[];
    /** Kraje, w których działa klient. */
    countries: CountryKey[];
    actions: ActionKey[];
    results: CaseResult[];
    /** Adres strony klienta. */
    url?: string;
    /** Rok rozpoczęcia współpracy. */
    since: number;
    /** Czy współpracę obejmuje NDA (wtedy bez szczegółów liczbowych i zrzutów poufnych danych). */
    nda: boolean;
    /** Platformy / technologie strony (slugi z PLATFORMS w navigation.ts) – łączą projekt ze stronami technologii. */
    platforms: string[];
}

/*
 * DUMMY (do potwierdzenia): `actions`, `since`, `platforms` oraz `nda` poza Gremi Personal (brak NDA – potwierdzone).
 */
const CASES: CaseStudy[] = [
    {
        slug: 'bear-wrap',
        name: 'Bear Wrap',
        image: bearWrap,
        activity: { pl: 'Oklejanie i zmiana koloru aut', en: 'Car wrapping studio', es: 'Rotulación y vinilado de coches' },
        place: { pl: 'Warszawa', en: 'Warsaw', es: 'Varsovia' },
        client: 'local',
        industry: 'automotive',
        languages: ['pl'],
        countries: ['pl'],
        actions: ['local', 'technical', 'schema', 'content'],
        results: [],
        since: 2023,
        nda: false,
        platforms: ['wordpress'],
    },
    {
        slug: 'centrum-zoliborz',
        name: 'Centrum Żoliborz',
        image: centrumZoliborz,
        activity: { pl: 'Sale szkoleniowe i coworking', en: 'Training rooms & coworking', es: 'Salas de formación y coworking' },
        place: { pl: 'Warszawa', en: 'Warsaw', es: 'Varsovia' },
        client: 'local',
        industry: 'workspace',
        languages: ['pl'],
        countries: ['pl'],
        actions: ['local', 'schema', 'speed'],
        results: [],
        since: 2022,
        nda: false,
        platforms: ['wordpress'],
    },
    {
        slug: 'queenopolis',
        name: 'Queenopolis',
        image: queenopolis,
        activity: { pl: 'Hodowla psów rasowych', en: 'Pedigree dog breeder', es: 'Criadero de perros de raza' },
        place: { pl: 'Polska', en: 'Poland', es: 'Polonia' },
        client: 'local',
        industry: 'pets',
        languages: ['pl'],
        countries: ['pl'],
        actions: ['content', 'technical'],
        results: [],
        since: 2024,
        nda: false,
        platforms: ['wordpress'],
    },
    {
        slug: 'gremi-personal',
        name: 'Gremi Personal',
        image: gremiPersonal,
        activity: { pl: 'Agencja pracy i rekrutacji', en: 'Staffing & recruitment', es: 'Agencia de empleo y selección' },
        place: { pl: 'Polska · Rumunia', en: 'Poland · Romania', es: 'Polonia · Rumanía' },
        client: 'b2b',
        industry: 'hr',
        // TODO: czy strona ma też wersję rumuńską?
        languages: ['pl'],
        countries: ['pl', 'ro'],
        actions: ['international', 'technical', 'schema', 'migration'],
        results: [],
        since: 2021,
        nda: false,
        platforms: ['wordpress'],
    },
];

/* ───────────── Filtry ───────────── */

/** Grupy filtrów w kolejności wyświetlania; `id` = nazwa parametru w adresie. */
export const FILTER_GROUPS = ['client', 'industry', 'lang', 'country', 'action'] as const;
export type FilterGroupId = (typeof FILTER_GROUPS)[number];

/** Wartości projektu w każdej grupie (zawsze tablica – projekt może mieć kilka). */
export type FilterValues = Record<FilterGroupId, string[]>;

export const FILTER_LABELS: Record<FilterGroupId, Labels<string>> = {
    client: CLIENT_LABELS,
    industry: INDUSTRY_LABELS,
    lang: LANGUAGE_LABELS,
    country: COUNTRY_LABELS,
    action: ACTION_LABELS,
};

const filterValues = (c: CaseStudy): FilterValues => ({
    client: [c.client],
    industry: [c.industry],
    lang: c.languages,
    country: c.countries,
    action: c.actions,
});

/* ───────────── Dostęp ───────────── */

/** Adres listy case studies w danym języku – z nawigacji (jedno źródło adresów). */
export const casesHref = (locale: Locale) =>
    navigation[locale].items.find((i) => i.id === 'case-studies')?.href ?? navigation[locale].home;

export interface CaseCardData {
    slug: string;
    name: string;
    href: string;
    image: ImageMetadata;
    activity: string;
    place: string;
    /** Zrealizowane działania – już przetłumaczone (tagi karty). */
    actions: string[];
    results: { value: string; label: string }[];
    url?: string;
    since: number;
    nda: boolean;
    platforms: string[];
    /** Klucze działań (do powiązań z usługami i wpisami). */
    actionKeys: ActionKey[];
    filters: FilterValues;
}

/** Projekty z tekstami w danym języku i adresem podstrony. */
export const caseStudies = (locale: Locale): CaseCardData[] =>
    CASES.map((c) => ({
        slug: c.slug,
        name: c.name,
        href: `${casesHref(locale)}/${c.slug}`,
        image: c.image,
        activity: c.activity[locale],
        place: c.place[locale],
        actions: c.actions.map((a) => ACTION_LABELS[a][locale]),
        results: c.results.map((r) => ({ value: r.value, label: r.label[locale] })),
        url: c.url,
        since: c.since,
        nda: c.nda,
        platforms: c.platforms,
        actionKeys: c.actions,
        filters: filterValues(c),
    }));

/** Adresy podstron projektów (getStaticPaths). */
export const caseSlugs = () => CASES.map((c) => c.slug);

/** Jeden projekt + projekt następny (po ostatnim – pierwszy). */
export const caseStudy = (locale: Locale, slug: string) => {
    const all = caseStudies(locale);
    const index = all.findIndex((c) => c.slug === slug);
    if (index === -1) throw new Error(`Brak case study "${slug}"`);
    return { item: all[index], next: all[(index + 1) % all.length] };
};

/** Fakty projektu do tabelki: grupa filtra → przetłumaczone wartości (puste grupy pominięte). */
export const caseFacts = (locale: Locale, item: CaseCardData) =>
    FILTER_GROUPS.map((group) => ({
        group,
        values: item.filters[group].map((v) => FILTER_LABELS[group][v]?.[locale] ?? v),
    })).filter((f) => f.values.length > 0);
