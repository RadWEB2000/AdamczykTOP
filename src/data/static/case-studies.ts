import type { ImageMetadata } from 'astro';
import type { Locale } from '@configs/i18n';
import { projects, activities, industries, projectLocations, type ProjectId } from '@static/projects';
import { cityById } from '@static/locations';
import { navigation } from '@static/navigation';
import catalog from '@img/projects/catalog.svg';
import storefront from '@img/projects/storefront.svg';
import local from '@img/projects/local.svg';
import services from '@img/projects/services.svg';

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

export type IndustryKey = keyof typeof industries;
export const INDUSTRY_LABELS: Labels<IndustryKey> = industries;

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

/** Tematy SEO omawiane w przykładach. */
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

// Materiał edukacyjny przypisany do wybranych kart. Opisuje podejście,
// nie stanowi raportu z wykonanych działań ani osiągniętych wyników.
interface Walkthrough {
    image: ImageMetadata;
    question: Record<Locale, string>;
    approach: Record<Locale, string>;
    actions: ActionKey[];
}

const walkthroughs: Partial<Record<ProjectId, Walkthrough>> = {
    '001': {
        image: catalog,
        actions: ['technical', 'content'],
        question: { pl: 'Jak pomóc kupującemu, który zna zastosowanie produktu, ale nie zna jego oznaczenia?', en: 'How can buyers find the right product if they know its purpose but not its model number?', es: '¿Cómo puede encontrar un producto quien conoce su uso, pero no la referencia?' },
        approach: {
            pl: 'Porównuję słowa używane w wyszukiwarce z nazewnictwem w katalogu. Gdy kilka modeli odpowiada na tę samą potrzebę, kieruję takie zapytanie do kategorii z porównaniem parametrów. Osobom szukającym konkretnego modelu łatwiej pomóc na karcie produktu. Sprawdzam osobno, na które strony trafiają obie grupy i z których wysyłają zapytania ofertowe.',
            en: 'I compare search terms with catalog labels. When several models meet the same need, I target that search with a category page that compares specifications. For a model number, a product page is more useful. I check where each group lands and which pages lead to requests for quotes.',
            es: 'Comparo los términos de búsqueda con los nombres del catálogo. Si varios modelos cubren la misma necesidad, propongo una categoría que permita comparar sus características. Para una referencia concreta, la ficha del producto resulta más útil. Compruebo dónde aterriza cada grupo y desde qué páginas pide presupuesto.',
        },
    },
    '002': {
        image: storefront,
        actions: ['ecommerce', 'technical'],
        question: { pl: 'Które kombinacje filtrów warto udostępnić w wynikach wyszukiwania?', en: 'Which combinations of filters deserve their own place in search results?', es: '¿Qué combinaciones de filtros merecen aparecer en los resultados de búsqueda?' },
        approach: {
            pl: 'Najpierw sprawdzam, czy klienci faktycznie szukają danej kombinacji cech i czy sklep ma dość produktów, żeby pomóc im w wyborze. Następnie porównuję zawartość takiej listy z istniejącymi kategoriami. Jeśli obie strony pokazują te same produkty, wybieram jeden adres do promowania w wyszukiwarce.',
            en: 'I check whether people search for a particular combination of attributes and whether the store has enough products to offer a meaningful choice. I then compare the filtered list with existing categories. If two pages show the same products, I select one URL to promote in search.',
            es: 'Compruebo si los usuarios buscan una combinación de características y si hay suficientes productos para poder elegir. Después comparo la lista filtrada con las categorías existentes. Si dos páginas muestran los mismos productos, elijo una única URL para posicionarla.',
        },
    },
    '003': {
        image: local,
        actions: ['local', 'content'],
        question: { pl: 'Czy osoba szukająca konkretnej usługi może od razu sprawdzić, czy oferta odpowiada jej potrzebom?', en: 'Can visitors searching for a specific service quickly tell if it meets their needs?', es: '¿Puede una persona que busca un servicio concreto saber enseguida si encaja con sus necesidades?' },
        approach: {
            pl: 'Zestawiam zapytania z wyszukiwarki z pytaniami, które klienci zadają przed wizytą. Na stronie usługi porządkuję informacje o zakresie prac, terminach i sposobie wyceny. Potem sprawdzam, czy osoby, które trafiły na tę stronę z wyszukiwarki, przechodzą do kontaktu.',
            en: 'I compare search queries with questions people ask before booking. On the service page, I organise information about what’s included, scheduling and how quotes work. I then check whether visitors arriving from search take the next step and get in touch.',
            es: 'Comparo las búsquedas con las preguntas que hacen los clientes antes de reservar. Organizo el contenido de cada servicio para explicar qué incluye, los plazos y cómo pedir presupuesto. Después compruebo si quienes llegan desde el buscador pasan a contactar con la empresa.',
        },
    },
    '004': {
        image: services,
        actions: ['content', 'local'],
        question: { pl: 'Kiedy dwie podobne usługi potrzebują osobnych podstron?', en: 'When do two similar services need separate pages?', es: '¿Cuándo conviene dedicar páginas distintas a dos servicios parecidos?' },
        approach: {
            pl: 'Sprawdzam, jakich informacji potrzebuje osoba planująca prace i co wpływa na wycenę. Jeżeli różnice sprowadzają się do nazewnictwa, opisuję oba warianty na jednej stronie. Gdy zmieniają się zakres prac i sposób przygotowania do realizacji, rozdzielam oferty i ułatwiam ich porównanie.',
            en: 'I look at what people need to know before starting work and what affects a quote. If the differences are mostly in terminology, I cover both options on one page. If the scope of work and preparation differ, I separate the services and make the options easy to compare.',
            es: 'Analizo qué necesita saber quien está planificando una obra y qué influye en el presupuesto. Si lo que cambia es el nombre, explico ambas variantes en una página. Si cambian el alcance y la preparación del trabajo, separo los servicios y facilito la comparación.',
        },
    },
};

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

/* ───────────── Dostęp ───────────── */

/** Adres listy case studies w danym języku – z nawigacji (jedno źródło adresów). */
export const casesHref = (locale: Locale) =>
    navigation[locale].items.find((i) => i.id === 'case-studies')?.href ?? navigation[locale].home;

export interface CaseCardData {
    slug: string;
    cityId?: string;
    name: string;
    href: string;
    image: ImageMetadata;
    expanded: boolean;
    activity: string;
    focus: string;
    question: string;
    approach: string;
    /** Tematy SEO omawiane w przykładach. */
    actions: string[];
    results: { value: string; label: string }[];
    /** Klucze działań (do powiązań z usługami i wpisami). */
    actionKeys: ActionKey[];
    filters: FilterValues;
}

const projectLabel = { pl: 'Projekt', en: 'Project', es: 'Proyecto' };

export const caseStudies = (locale: Locale): CaseCardData[] => {
    const base = casesHref(locale);
    return projects.map(({ id, activity }) => {
        const slug = `p-${id}`;
        const { industry, label } = activities[activity];
        const location = projectLocations[id];
        const city = location && 'cityId' in location ? cityById(location.cityId, locale) : undefined;
        const country = location && 'country' in location ? location.country : city?.country;
        const article = walkthroughs[id];
        const actions = article?.actions ?? [];
        return {
            slug,
            cityId: city?.id,
            name: city ? `${label[locale]} – ${city.label}` : label[locale],
            href: article ? `${base}/${slug}` : `${base}#${slug}`,
            expanded: !!article,
            image: article?.image ?? services,
            activity: industries[industry][locale],
            focus: `${projectLabel[locale]} ${id}`,
            question: article?.question[locale] ?? '',
            approach: article?.approach[locale] ?? '',
            actions: actions.map((key) => ACTION_LABELS[key][locale]),
            results: [],
            actionKeys: actions,
            filters: {
                industry: [industry],
                client: industry === 'ecommerce' ? ['ecommerce'] : [],
                action: actions,
                country: country ? [country] : [],
                lang: [],
            },
        };
    });
};

// Samodzielne strony powstają tylko dla projektów z opisem.
export const caseSlugs = () => projects.filter(({ id }) => walkthroughs[id]).map(({ id }) => `p-${id}`);

/** Jeden projekt + projekt następny (po ostatnim – pierwszy). */
export const caseStudy = (locale: Locale, slug: string) => {
    const all = caseStudies(locale).filter((item) => item.expanded);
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
