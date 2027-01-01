import type { Locale } from '@configs/i18n';
import { menuCities } from '@static/locations';

/* ───────────────────────── Typy ───────────────────────── */

export type FlagCode = 'pl' | 'es' | 'us';

export interface NavLink {
    label: string;
    href: string;
    description?: string;
    flag?: FlagCode;
}

/** list – lista tekstowa · pills – chmurka „pigułek” · flags – państwa z flagami */
export type NavDisplay = 'list' | 'pills' | 'flags';

export interface NavGroup {
    title: string;
    href?: string;
    /** Link „Wszystkie …” na końcu listy (pełna lista na stronie huba). */
    more?: NavLink;
    display: NavDisplay;
    links: NavLink[];
}

export interface NavColumn {
    title: string;
    href?: string;
    description?: string;
    /** Linki bez podgrupy. */
    links: NavLink[];
    display?: NavDisplay;
    /** Kolejne podgrupy w tej samej kolumnie. */
    groups?: NavGroup[];
    /** Kolumna na dwie szerokości. */
    span?: 1 | 2;
}

export interface NavAside {
    eyebrow: string;
    title: string;
    text: string;
    link: NavLink;
}

export type MegaVariant = 'services' | 'expertise';

export type NavItem =
    | { type: 'link'; id: string; label: string; href: string }
    | { type: 'mega'; id: string; label: string; href: string; variant: MegaVariant; aside?: NavAside; columns: NavColumn[] }
    | { type: 'dropdown'; id: string; label: string; href: string; links: NavLink[] };

export interface NavigationData {
    home: string;
    contact: string;
    items: NavItem[];
}

/** Wszystkie linki kolumny (także z podgrup i nagłówków podgrup). */
export const columnLinks = (col: NavColumn): NavLink[] => [
    ...col.links,
    ...(col.groups ?? []).flatMap((g) => [...(g.href ? [{ label: g.title, href: g.href }] : []), ...g.links]),
];

/* ───────────────────── Platformy i technologie ───────────────────── */

export interface Platform {
    slug: string;
    label: string;
    /** platform – CMS / silnik sklepu · tech – framework / technologia */
    kind: 'platform' | 'tech';
    /** Platformy dostępne tylko na danym rynku (np. Shoper – tylko PL). */
    only?: Locale[];
}

/** Kolejność = kolejność w menu (od najpopularniejszych). */
export const PLATFORMS: Platform[] = [
    { slug: 'wordpress', label: 'WordPress', kind: 'platform' },
    { slug: 'woocommerce', label: 'WooCommerce', kind: 'platform' },
    { slug: 'shopify', label: 'Shopify', kind: 'platform' },
    { slug: 'prestashop', label: 'PrestaShop', kind: 'platform' },
    { slug: 'shoper', label: 'Shoper', kind: 'platform', only: ['pl'] },
    { slug: 'idosell', label: 'IdoSell', kind: 'platform', only: ['pl'] },
    { slug: 'redcart', label: 'RedCart', kind: 'platform', only: ['pl'] },
    { slug: 'shopgold', label: 'ShopGold', kind: 'platform', only: ['pl'] },
    { slug: 'webflow', label: 'Webflow', kind: 'platform' },
    { slug: 'strapi', label: 'Strapi', kind: 'tech' },
    { slug: 'sanity', label: 'Sanity', kind: 'tech' },
    { slug: 'payload', label: 'Payload', kind: 'tech' },
    { slug: 'astro', label: 'Astro', kind: 'tech' },
    { slug: 'nextjs', label: 'Next.js', kind: 'tech' },
    { slug: 'laravel', label: 'Laravel', kind: 'tech' },
    { slug: 'html', label: 'HTML', kind: 'tech' },
];

/** Wszystkie platformy dostępne w danym języku (strony platform – także te spoza menu). */
export const platformsFor = (locale: Locale) => PLATFORMS.filter((p) => !p.only || p.only.includes(locale));

/** W menu tylko 8 najważniejszych – pełna lista jest na stronie huba. */
const MENU_PLATFORMS: Record<Locale, string[]> = {
    pl: ['wordpress', 'woocommerce', 'shopify', 'prestashop', 'shoper', 'idosell', 'nextjs', 'astro'],
    en: ['wordpress', 'woocommerce', 'shopify', 'webflow', 'strapi', 'nextjs', 'astro', 'laravel'],
    es: ['wordpress', 'woocommerce', 'prestashop', 'shopify', 'webflow', 'strapi', 'nextjs', 'astro'],
};

const platforms = (locale: Locale, base: string): NavLink[] =>
    MENU_PLATFORMS[locale].map((slug) => {
        const p = PLATFORMS.find((x) => x.slug === slug)!;
        return { label: p.label, href: `${base}/${p.slug}` };
    });

/** Miasta w menu – z danych lokalizacji; strona miasta leży pod stroną kraju głównego rynku. */
const cities = (locale: Locale, countryHref: string): NavLink[] =>
    menuCities(locale).map((c) => ({ label: c.label, href: `${countryHref}/${c.slug}` }));

/* ───────────────────────── PL ───────────────────────── */

const pl: NavigationData = {
    home: '/',
    contact: '/kontakt',
    items: [
        { type: 'link', id: 'home', label: 'Start', href: '/' },
        { type: 'link', id: 'about', label: 'O mnie', href: '/o-mnie' },
        {
            type: 'mega',
            id: 'services',
            label: 'Usługi',
            href: '/uslugi',
            variant: 'services',
            aside: {
                eyebrow: 'Usługi SEO',
                title: 'SEO od audytu po wzrost.',
                text: 'Diagnoza, strategia, wdrożenia i treści — jedna osoba odpowiedzialna za wynik w Polsce, Hiszpanii i USA.',
                link: { label: 'Cała oferta', href: '/uslugi' },
            },
            columns: [
                {
                    title: 'Audyty i analizy',
                    href: '/uslugi/audyt',
                    description: 'Precyzyjna diagnostyka witryny i konkurencji, pokazująca co i jak poprawić.',
                    links: [
                        { label: 'Audyt SEO', href: '/uslugi/audyt/seo' },
                        { label: 'Audyt techniczny', href: '/uslugi/audyt/techniczny' },
                        { label: 'Analiza konkurencji', href: '/uslugi/audyt/analiza-konkurencji' },
                        { label: 'Audyt dostępności', href: '/uslugi/audyt/dostepnosci' },
                        { label: 'Konsultacje SEO', href: '/uslugi/audyt/konsultacje' },
                    ],
                },
                {
                    title: 'Pozycjonowanie',
                    href: '/uslugi/pozycjonowanie',
                    description: 'Dedykowane strategie SEO dopasowane do Twojej branży i celów biznesowych.',
                    links: [
                        { label: 'SEO e-commerce', href: '/uslugi/pozycjonowanie/sklepow' },
                        { label: 'SEO lokalne', href: '/uslugi/pozycjonowanie/lokalne' },
                        { label: 'SEO międzynarodowe', href: '/uslugi/pozycjonowanie/miedzynarodowe' },
                        { label: 'AI SEO / GEO', href: '/uslugi/pozycjonowanie/ai' },
                    ],
                },
                {
                    title: 'SEO techniczne',
                    href: '/uslugi/seo-techniczne',
                    description: 'Kod, migracje i optymalizacja szybkości dla pełnej stabilności strony.',
                    links: [
                        { label: 'Migracje stron', href: '/uslugi/seo-techniczne/migracje' },
                        { label: 'Core Web Vitals', href: '/uslugi/seo-techniczne/core-web-vitals' },
                        { label: 'Dane strukturalne', href: '/uslugi/seo-techniczne/dane-strukturalne' },
                        { label: 'Opieka i rozwój strony', href: '/uslugi/seo-techniczne/opieka' },
                    ],
                },
                {
                    title: 'Content marketing',
                    href: '/uslugi/content-marketing',
                    description: 'Wartościowe treści, które budują widoczność i przyciągają klientów.',
                    links: [
                        { label: 'Strategia treści', href: '/uslugi/content-marketing/strategia' },
                        { label: 'Copywriting SEO', href: '/uslugi/content-marketing/copywriting' },
                        { label: 'Opisy produktów i kategorii', href: '/uslugi/content-marketing/opisy-produktow' },
                        { label: 'Odświeżanie treści', href: '/uslugi/content-marketing/odswiezanie' },
                    ],
                },
                {
                    title: 'Link building',
                    href: '/uslugi/link-building',
                    description: 'Skuteczne budowanie autorytetu domeny poprzez wartościowe odnośniki.',
                    links: [
                        { label: 'Artykuły sponsorowane', href: '/uslugi/link-building/artykuly-sponsorowane' },
                        { label: 'Odzyskiwanie linków', href: '/uslugi/link-building/odzyskiwanie-linkow' },
                        { label: 'Usuwanie toksycznych linków', href: '/uslugi/link-building/usuwanie-toksycznych-linkow' },
                    ],
                },
            ],
        },
        {
            type: 'mega',
            id: 'expertise',
            label: 'Specjalizacje',
            href: '/specjalizacje',
            variant: 'expertise',
            aside: {
                eyebrow: 'Specjalizacje',
                title: 'SEO dopasowane do Ciebie.',
                text: 'Twoja branża, rynek i technologia — strategia, która uwzględnia wszystkie trzy.',
                link: { label: 'Nie ma Twojej specjalizacji? Napisz', href: '/kontakt' },
            },
            columns: [
                {
                    title: 'Branże',
                    href: '/specjalizacje/branze',
                    display: 'list',
                    // TODO: lista przykładowa – do podmiany na branże z case studies
                    links: [
                        { label: 'Medycyna i zdrowie', href: '/specjalizacje/branze/medycyna' },
                        { label: 'Kancelarie prawne', href: '/specjalizacje/branze/prawo' },
                        { label: 'Nieruchomości', href: '/specjalizacje/branze/nieruchomosci' },
                        { label: 'Budownictwo i przemysł', href: '/specjalizacje/branze/przemysl' },
                        { label: 'Turystyka i hotelarstwo', href: '/specjalizacje/branze/turystyka' },
                    ],
                    groups: [
                        {
                            title: 'Typy biznesu',
                            href: '/specjalizacje/typy-biznesu',
                            display: 'list',
                            links: [
                                { label: 'Sklepy internetowe', href: '/specjalizacje/typy-biznesu/e-commerce' },
                                { label: 'Firmy usługowe i lokalne', href: '/specjalizacje/typy-biznesu/firmy-lokalne' },
                                { label: 'B2B i SaaS', href: '/specjalizacje/typy-biznesu/b2b-saas' },
                                { label: 'Marka osobista', href: '/specjalizacje/typy-biznesu/marka-osobista' },
                            ],
                        },
                    ],
                },
                {
                    title: 'Lokalizacje',
                    href: '/specjalizacje/lokalizacje',
                    span: 2,
                    links: [],
                    groups: [
                        {
                            title: 'Państwa',
                            display: 'flags',
                            links: [
                                { label: 'Polska', flag: 'pl', href: '/specjalizacje/lokalizacje/polska' },
                                { label: 'Hiszpania', flag: 'es', href: '/specjalizacje/lokalizacje/hiszpania' },
                                { label: 'USA', flag: 'us', href: '/specjalizacje/lokalizacje/usa' },
                            ],
                        },
                        {
                            title: 'Miasta',
                            display: 'pills',
                            more: { label: 'Wszystkie miasta', href: '/specjalizacje/lokalizacje' },
                            links: cities('pl', '/specjalizacje/lokalizacje/polska'),
                        },
                    ],
                },
                {
                    title: 'Platformy i technologie',
                    href: '/specjalizacje/technologie',
                    links: [],
                    groups: [
                        {
                            title: '',
                            display: 'pills',
                            links: platforms('pl', '/specjalizacje/technologie'),
                            more: { label: 'Wszystkie technologie', href: '/specjalizacje/technologie' },
                        },
                    ],
                },
            ],
        },
        { type: 'link', id: 'case-studies', label: 'Case studies', href: '/case-studies' },
        {
            type: 'dropdown',
            id: 'calculators',
            label: 'Kalkulator',
            href: '/kalkulator',
            links: [
                { label: 'Kalkulator SEO', href: '/kalkulator#seo', description: 'Oszacuj miesięczny budżet SEO' },
                {
                    label: 'Kalkulator link buildingu',
                    href: '/kalkulator#link-building',
                    description: 'Budżet na publikacje + 15% prowizji',
                },
            ],
        },
        {
            type: 'dropdown',
            id: 'blog',
            label: 'Blog',
            href: '/blog',
            links: [
                { label: 'Wiedza', href: '/blog/wiedza', description: 'Poradniki i analizy SEO krok po kroku' },
                { label: 'Newsy', href: '/blog/newsy', description: 'Zmiany w Google, AI i branży SEO' },
                { label: 'Aktualności', href: '/blog/aktualnosci', description: 'Co nowego u mnie: projekty, wystąpienia, YouTube' },
            ],
        },
    ],
};

/* ───────────────────────── EN ───────────────────────── */

const en: NavigationData = {
    home: '/en',
    contact: '/en/contact',
    items: [
        { type: 'link', id: 'home', label: 'Home', href: '/en' },
        { type: 'link', id: 'about', label: 'About', href: '/en/about' },
        {
            type: 'mega',
            id: 'services',
            label: 'Services',
            href: '/en/services',
            variant: 'services',
            aside: {
                eyebrow: 'SEO services',
                title: 'SEO from audit to growth.',
                text: 'Diagnosis, strategy, implementation and content — one person accountable for results across the US, Spain and Poland.',
                link: { label: 'All services', href: '/en/services' },
            },
            columns: [
                {
                    title: 'SEO audits',
                    href: '/en/services/audits',
                    description: 'Precise diagnostics of your site and competitors, showing what to fix and how.',
                    links: [
                        { label: 'SEO audit', href: '/en/services/audits/seo' },
                        { label: 'Technical SEO audit', href: '/en/services/audits/technical' },
                        { label: 'Competitor analysis', href: '/en/services/audits/competitor-analysis' },
                        { label: 'Accessibility audit', href: '/en/services/audits/accessibility' },
                        { label: 'SEO consulting', href: '/en/services/audits/consulting' },
                    ],
                },
                {
                    title: 'SEO strategy',
                    href: '/en/services/seo',
                    description: 'Tailored SEO strategies matched to your industry and business goals.',
                    links: [
                        { label: 'E-commerce SEO', href: '/en/services/seo/ecommerce' },
                        { label: 'Local SEO', href: '/en/services/seo/local' },
                        { label: 'International SEO', href: '/en/services/seo/international' },
                        { label: 'AI SEO / GEO', href: '/en/services/seo/ai' },
                    ],
                },
                {
                    title: 'Technical SEO',
                    href: '/en/services/technical-seo',
                    description: 'Code, migrations and speed optimization for a rock-solid website.',
                    links: [
                        { label: 'Website migrations', href: '/en/services/technical-seo/migrations' },
                        { label: 'Core Web Vitals', href: '/en/services/technical-seo/core-web-vitals' },
                        { label: 'Structured data', href: '/en/services/technical-seo/structured-data' },
                        { label: 'Website care & growth', href: '/en/services/technical-seo/maintenance' },
                    ],
                },
                {
                    title: 'Content marketing',
                    href: '/en/services/content-marketing',
                    description: 'Valuable content that builds visibility and attracts customers.',
                    links: [
                        { label: 'Content strategy', href: '/en/services/content-marketing/strategy' },
                        { label: 'SEO copywriting', href: '/en/services/content-marketing/copywriting' },
                        { label: 'Product & category copy', href: '/en/services/content-marketing/product-descriptions' },
                        { label: 'Content refresh', href: '/en/services/content-marketing/refresh' },
                    ],
                },
                {
                    title: 'Link building',
                    href: '/en/services/link-building',
                    description: 'Building domain authority through high-quality backlinks.',
                    links: [
                        { label: 'Sponsored articles', href: '/en/services/link-building/sponsored-articles' },
                        { label: 'Link reclamation', href: '/en/services/link-building/link-reclamation' },
                        { label: 'Toxic link removal', href: '/en/services/link-building/toxic-link-removal' },
                    ],
                },
            ],
        },
        {
            type: 'mega',
            id: 'expertise',
            label: 'Expertise',
            href: '/en/expertise',
            variant: 'expertise',
            aside: {
                eyebrow: 'Expertise',
                title: 'SEO built around you.',
                text: 'Your industry, market and tech stack — a strategy that accounts for all three.',
                link: { label: 'Not listed? Get in touch', href: '/en/contact' },
            },
            columns: [
                {
                    title: 'Industries',
                    href: '/en/expertise/industries',
                    display: 'list',
                    // TODO: sample list – replace with industries from case studies
                    links: [
                        { label: 'Healthcare', href: '/en/expertise/industries/healthcare' },
                        { label: 'Law firms', href: '/en/expertise/industries/law-firms' },
                        { label: 'Real estate', href: '/en/expertise/industries/real-estate' },
                        { label: 'Construction & manufacturing', href: '/en/expertise/industries/manufacturing' },
                        { label: 'Travel & hospitality', href: '/en/expertise/industries/hospitality' },
                    ],
                    groups: [
                        {
                            title: 'Business types',
                            href: '/en/expertise/business-types',
                            display: 'list',
                            links: [
                                { label: 'Online stores', href: '/en/expertise/business-types/ecommerce' },
                                { label: 'Local & service businesses', href: '/en/expertise/business-types/local-businesses' },
                                { label: 'B2B & SaaS', href: '/en/expertise/business-types/b2b-saas' },
                                { label: 'Personal brands', href: '/en/expertise/business-types/personal-brands' },
                            ],
                        },
                    ],
                },
                {
                    title: 'Locations',
                    href: '/en/expertise/locations',
                    span: 2,
                    links: [],
                    groups: [
                        {
                            title: 'Countries',
                            display: 'flags',
                            links: [
                                { label: 'United States', flag: 'us', href: '/en/expertise/locations/usa' },
                                { label: 'Spain', flag: 'es', href: '/en/expertise/locations/spain' },
                                { label: 'Poland', flag: 'pl', href: '/en/expertise/locations/poland' },
                            ],
                        },
                        {
                            title: 'Cities',
                            display: 'pills',
                            more: { label: 'All cities', href: '/en/expertise/locations' },
                            links: cities('en', '/en/expertise/locations/usa'),
                        },
                    ],
                },
                {
                    title: 'Platforms & tech',
                    href: '/en/expertise/technologies',
                    links: [],
                    groups: [
                        {
                            title: '',
                            display: 'pills',
                            links: platforms('en', '/en/expertise/technologies'),
                            more: { label: 'All technologies', href: '/en/expertise/technologies' },
                        },
                    ],
                },
            ],
        },
        { type: 'link', id: 'case-studies', label: 'Case studies', href: '/en/case-studies' },
        {
            type: 'dropdown',
            id: 'calculators',
            label: 'Calculators',
            href: '/en/calculator',
            links: [
                { label: 'SEO cost calculator', href: '/en/calculator#seo', description: 'Estimate your monthly SEO budget' },
                {
                    label: 'Link building calculator',
                    href: '/en/calculator#link-building',
                    description: 'Publication budget + 15% fee',
                },
            ],
        },
        {
            type: 'dropdown',
            id: 'blog',
            label: 'Blog',
            href: '/en/blog',
            links: [
                { label: 'Knowledge', href: '/en/blog/knowledge', description: 'SEO guides and deep dives' },
                { label: 'News', href: '/en/blog/news', description: 'Google, AI and SEO industry updates' },
                { label: 'Updates', href: '/en/blog/updates', description: "What's new with me: projects, talks, YouTube" },
            ],
        },
    ],
};

/* ───────────────────────── ES ───────────────────────── */

const es: NavigationData = {
    home: '/es',
    contact: '/es/contacto',
    items: [
        { type: 'link', id: 'home', label: 'Inicio', href: '/es' },
        { type: 'link', id: 'about', label: 'Sobre mí', href: '/es/sobre-mi' },
        {
            type: 'mega',
            id: 'services',
            label: 'Servicios',
            href: '/es/servicios',
            variant: 'services',
            aside: {
                eyebrow: 'Servicios SEO',
                title: 'SEO de la auditoría al crecimiento.',
                text: 'Diagnóstico, estrategia, implementación y contenidos: una sola persona responsable del resultado en España, EE. UU. y Polonia.',
                link: { label: 'Todos los servicios', href: '/es/servicios' },
            },
            columns: [
                {
                    title: 'Auditorías SEO',
                    href: '/es/servicios/auditorias',
                    description: 'Diagnóstico preciso de tu web y de la competencia: qué mejorar y cómo.',
                    links: [
                        { label: 'Auditoría SEO', href: '/es/servicios/auditorias/seo' },
                        { label: 'Auditoría SEO técnica', href: '/es/servicios/auditorias/tecnica' },
                        { label: 'Análisis de la competencia', href: '/es/servicios/auditorias/competencia' },
                        { label: 'Auditoría de accesibilidad', href: '/es/servicios/auditorias/accesibilidad' },
                        { label: 'Consultoría SEO', href: '/es/servicios/auditorias/consultoria' },
                    ],
                },
                {
                    title: 'Posicionamiento web',
                    href: '/es/servicios/posicionamiento',
                    description: 'Estrategias SEO a medida de tu sector y tus objetivos de negocio.',
                    links: [
                        { label: 'SEO para e-commerce', href: '/es/servicios/posicionamiento/ecommerce' },
                        { label: 'SEO local', href: '/es/servicios/posicionamiento/local' },
                        { label: 'SEO internacional', href: '/es/servicios/posicionamiento/internacional' },
                        { label: 'SEO para IA / GEO', href: '/es/servicios/posicionamiento/ia' },
                    ],
                },
                {
                    title: 'SEO técnico',
                    href: '/es/servicios/seo-tecnico',
                    description: 'Código, migraciones y velocidad para una web totalmente estable.',
                    links: [
                        { label: 'Migraciones web', href: '/es/servicios/seo-tecnico/migraciones' },
                        { label: 'Core Web Vitals', href: '/es/servicios/seo-tecnico/core-web-vitals' },
                        { label: 'Datos estructurados', href: '/es/servicios/seo-tecnico/datos-estructurados' },
                        { label: 'Mantenimiento SEO', href: '/es/servicios/seo-tecnico/mantenimiento' },
                    ],
                },
                {
                    title: 'Marketing de contenidos',
                    href: '/es/servicios/marketing-de-contenidos',
                    description: 'Contenido de valor que genera visibilidad y atrae clientes.',
                    links: [
                        { label: 'Estrategia de contenidos', href: '/es/servicios/marketing-de-contenidos/estrategia' },
                        { label: 'Redacción SEO', href: '/es/servicios/marketing-de-contenidos/redaccion-seo' },
                        { label: 'Descripciones de productos', href: '/es/servicios/marketing-de-contenidos/descripciones-productos' },
                        { label: 'Actualización de contenidos', href: '/es/servicios/marketing-de-contenidos/actualizacion' },
                    ],
                },
                {
                    title: 'Link building',
                    href: '/es/servicios/link-building',
                    description: 'Autoridad de dominio construida con enlaces de calidad.',
                    links: [
                        { label: 'Artículos patrocinados', href: '/es/servicios/link-building/articulos-patrocinados' },
                        { label: 'Recuperación de enlaces', href: '/es/servicios/link-building/recuperacion-enlaces' },
                        { label: 'Eliminación de enlaces tóxicos', href: '/es/servicios/link-building/eliminacion-enlaces-toxicos' },
                    ],
                },
            ],
        },
        {
            type: 'mega',
            id: 'expertise',
            label: 'Especialidades',
            href: '/es/especialidades',
            variant: 'expertise',
            aside: {
                eyebrow: 'Especialidades',
                title: 'SEO hecho a tu medida.',
                text: 'Tu sector, tu mercado y tu tecnología: una estrategia que tiene en cuenta los tres.',
                link: { label: '¿No aparece lo tuyo? Escríbeme', href: '/es/contacto' },
            },
            columns: [
                {
                    title: 'Sectores',
                    href: '/es/especialidades/sectores',
                    display: 'list',
                    // TODO: lista de ejemplo – sustituir por sectores de los casos de éxito
                    links: [
                        { label: 'Salud y medicina', href: '/es/especialidades/sectores/salud' },
                        { label: 'Despachos de abogados', href: '/es/especialidades/sectores/abogados' },
                        { label: 'Inmobiliarias', href: '/es/especialidades/sectores/inmobiliario' },
                        { label: 'Construcción e industria', href: '/es/especialidades/sectores/industria' },
                        { label: 'Turismo y hostelería', href: '/es/especialidades/sectores/turismo' },
                    ],
                    groups: [
                        {
                            title: 'Tipos de negocio',
                            href: '/es/especialidades/tipos-de-negocio',
                            display: 'list',
                            links: [
                                { label: 'Tiendas online', href: '/es/especialidades/tipos-de-negocio/tiendas-online' },
                                { label: 'Negocios locales y de servicios', href: '/es/especialidades/tipos-de-negocio/negocios-locales' },
                                { label: 'B2B y SaaS', href: '/es/especialidades/tipos-de-negocio/b2b-saas' },
                                { label: 'Marca personal', href: '/es/especialidades/tipos-de-negocio/marca-personal' },
                            ],
                        },
                    ],
                },
                {
                    title: 'Ubicaciones',
                    href: '/es/especialidades/ubicaciones',
                    span: 2,
                    links: [],
                    groups: [
                        {
                            title: 'Países',
                            display: 'flags',
                            links: [
                                { label: 'España', flag: 'es', href: '/es/especialidades/ubicaciones/espana' },
                                { label: 'Estados Unidos', flag: 'us', href: '/es/especialidades/ubicaciones/estados-unidos' },
                                { label: 'Polonia', flag: 'pl', href: '/es/especialidades/ubicaciones/polonia' },
                            ],
                        },
                        {
                            title: 'Ciudades',
                            display: 'pills',
                            more: { label: 'Todas las ciudades', href: '/es/especialidades/ubicaciones' },
                            links: cities('es', '/es/especialidades/ubicaciones/espana'),
                        },
                    ],
                },
                {
                    title: 'Plataformas y tecnologías',
                    href: '/es/especialidades/tecnologias',
                    links: [],
                    groups: [
                        {
                            title: '',
                            display: 'pills',
                            links: platforms('es', '/es/especialidades/tecnologias'),
                            more: { label: 'Todas las tecnologías', href: '/es/especialidades/tecnologias' },
                        },
                    ],
                },
            ],
        },
        { type: 'link', id: 'case-studies', label: 'Casos de éxito', href: '/es/casos-de-exito' },
        {
            type: 'dropdown',
            id: 'calculators',
            label: 'Calculadoras',
            href: '/es/calculadora',
            links: [
                { label: 'Calculadora SEO', href: '/es/calculadora#seo', description: 'Estima tu presupuesto SEO mensual' },
                {
                    label: 'Calculadora de link building',
                    href: '/es/calculadora#link-building',
                    description: 'Presupuesto de publicaciones + 15% de comisión',
                },
            ],
        },
        {
            type: 'dropdown',
            id: 'blog',
            label: 'Blog',
            href: '/es/blog',
            links: [
                { label: 'Conocimiento', href: '/es/blog/conocimiento', description: 'Guías y análisis SEO paso a paso' },
                { label: 'Noticias', href: '/es/blog/noticias', description: 'Novedades de Google, IA y SEO' },
                { label: 'Actualidad', href: '/es/blog/actualidad', description: 'Novedades sobre mí: proyectos, charlas, YouTube' },
            ],
        },
    ],
};

export const navigation: Record<Locale, NavigationData> = { pl, en, es };
