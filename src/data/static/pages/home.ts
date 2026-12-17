import type { Locale } from '@configs/i18n';
import type { FlagCode } from '@static/navigation';

/*
 * Treści strony głównej (PL / EN / ES).
 * Listy usług i specjalizacji NIE są tu powielane – sekcje biorą je z `navigation.ts`.
 * Zdjęcia są wskazywane kluczem, a importowane w komponentach (astro:assets).
 */

export type PortraitImage = 'aleksandra-sniezek' | 'damian-galan' | 'irena-politowska' | 'michal-nowak' | 'pawel-barton';

interface Link {
    label: string;
    href: string;
}

export interface HomeContent {
    meta: { title: string; description: string };
    hero: {
        eyebrow: string;
        /** Kolejne wiersze nagłówka; wiersz `accent` dostaje kolor marki. */
        title: string[];
        accent: number;
        lede: string;
        primary: string;
        secondary: Link;
        markets: { label: string; items: { flag: FlagCode; label: string }[] };
        portraitAlt: string;
    };
    clients: { title: string };
    services: { eyebrow: string; title: string; lede: string; more: string };
    approach: { eyebrow: string; title: string; steps: { title: string; text: string }[] };
    about: {
        eyebrow: string;
        title: string;
        text: string;
        points: { title: string; text: string }[];
        link: Link;
        photoAlt: string;
    };
    expertise: { eyebrow: string; title: string; lede: string; more: string };
    cases: {
        eyebrow: string;
        title: string;
        more: Link;
        /* projekty: @static/case-studies */
    };
    calculator: {
        eyebrow: string;
        title: string;
        text: string;
        budget: string;
        fee: string;
        total: string;
        /** Kod waluty ISO 4217 i locale formatowania liczb. */
        currency: string;
        numberLocale: string;
        range: { min: number; max: number; step: number; value: number };
        link: Link;
    };
    testimonials: {
        eyebrow: string;
        title: string;
        /** Tekst zastępczy, dopóki opinia nie zostanie uzupełniona. */
        pending: string;
        items: { name: string; role: string; quote: string | null; photo: PortraitImage }[];
    };
    final: { eyebrow: string; title: string; text: string; cta: string };
}

/* TODO: treści opinii (quote) – do uzupełnienia prawdziwymi wypowiedziami klientów. */
const people = (roles: Partial<Record<PortraitImage, string>>) =>
    (
        [
            ['pawel-barton', 'Paweł Bartoń'],
            ['michal-nowak', 'Michał Nowak'],
            ['irena-politowska', 'Irena Politowska'],
            ['aleksandra-sniezek', 'Aleksandra Śnieżek'],
            ['damian-galan', 'Damian Galan'],
        ] as const
    ).map(([photo, name]) => ({ name, role: roles[photo] ?? '', quote: null, photo }));

const pl: HomeContent = {
    meta: {
        title: 'Adamczyk.TOP — konsultant SEO dla firm z Polski, Hiszpanii i USA',
        description:
            'Audyty SEO, pozycjonowanie, SEO techniczne, content i link building. Jedna osoba odpowiedzialna za wynik — po polsku, angielsku i hiszpańsku.',
    },
    hero: {
        eyebrow: 'Konsultant SEO',
        title: ['SEO, które', 'robi wynik,', 'nie raporty.'],
        accent: 1,
        lede: 'Audyty, strategia, SEO techniczne, treści i link building — prowadzone przez jedną osobę, która odpowiada za efekt.',
        primary: 'Bezpłatna konsultacja',
        secondary: { label: 'Zobacz case studies', href: '/case-studies' },
        markets: {
            label: 'Rynki',
            items: [
                { flag: 'pl', label: 'Polska' },
                { flag: 'es', label: 'Hiszpania' },
                { flag: 'us', label: 'USA' },
            ],
        },
        portraitAlt: 'Adamczyk — konsultant SEO',
    },
    clients: { title: 'Doświadczenie z projektów dla' },
    services: {
        eyebrow: 'Usługi',
        title: 'Pięć obszarów. Jeden cel: ruch, który sprzedaje.',
        lede: 'Każdy projekt zaczynam od diagnozy, a potem łączę tylko te usługi, które realnie przesuną wynik.',
        more: 'Cała oferta',
    },
    approach: {
        eyebrow: 'Jak pracuję',
        title: 'Od diagnozy do wzrostu. Bez zgadywania.',
        steps: [
            {
                title: 'Audyt',
                text: 'Sprawdzam technikę, treści, linki i konkurencję. Dostajesz listę problemów ułożoną według wpływu na wynik.',
            },
            {
                title: 'Strategia',
                text: 'Wybieram frazy i podstrony, które realnie przyniosą klientów, i ustalam kolejność prac.',
            },
            {
                title: 'Wdrożenie',
                text: 'Poprawki techniczne, treści i link building wykonuję sam albo prowadzę Twój zespół krok po kroku.',
            },
            {
                title: 'Pomiar',
                text: 'Co miesiąc pokazuję, co zmieniło się w ruchu i zapytaniach, i co robimy dalej.',
            },
        ],
    },
    about: {
        eyebrow: 'O mnie',
        title: 'Jedna osoba. Pełna odpowiedzialność.',
        text: 'Prowadzę SEO dla firm z Polski, Hiszpanii i USA. Nie przekazuję projektów handlowcom ani juniorom: z kim rozmawiasz, ten wykonuje pracę.',
        points: [
            { title: 'Bez pośredników', text: 'Masz bezpośredni kontakt z osobą, która zna Twój projekt od podszewki.' },
            { title: 'Trzy rynki, trzy języki', text: 'Polski, angielski i hiszpański — także w SEO międzynarodowym i hreflang.' },
            { title: 'SEO od strony kodu', text: 'Migracje, wydajność i rozwój serwisu robię z myślą o wyszukiwarce.' },
        ],
        link: { label: 'Więcej o mnie', href: '/o-mnie' },
        photoAlt: 'Adamczyk podczas pracy nad strategią SEO',
    },
    expertise: {
        eyebrow: 'Specjalizacje',
        title: 'Znam Twoją branżę, rynek i technologię.',
        lede: 'SEO dla kliniki w Warszawie wygląda inaczej niż dla sklepu na Shopify w Teksasie. Strategię dopasowuję do wszystkich trzech.',
        more: 'Wszystkie specjalizacje',
    },
    cases: {
        eyebrow: 'Case studies',
        title: 'Projekty, przy których pracowałem.',
        more: { label: 'Wszystkie case studies', href: '/case-studies' },
    },
    calculator: {
        eyebrow: 'Kalkulator link buildingu',
        title: 'Policz budżet na linki w 10 sekund.',
        text: 'Ustaw kwotę na publikacje. Doliczam do niej 15% za napisanie i opublikowanie artykułów.',
        budget: 'Budżet na publikacje',
        fee: 'Prowizja 15%',
        total: 'Razem',
        currency: 'PLN',
        numberLocale: 'pl-PL',
        range: { min: 1000, max: 30000, step: 500, value: 5000 },
        link: { label: 'Pełny kalkulator SEO', href: '/kalkulator' },
    },
    testimonials: {
        eyebrow: 'Opinie',
        title: 'Co mówią klienci.',
        pending: 'Treść opinii w przygotowaniu.',
        items: people({
            'pawel-barton': 'Lider SEO, Lumo by Performance Media',
            'michal-nowak': 'Junior CEO, Borówkowy Gaj',
        }),
    },
    final: {
        eyebrow: 'Kontakt',
        title: 'Sprawdźmy, ile ruchu oddajesz konkurencji.',
        text: 'Napisz, czym się zajmujesz i na jakim rynku działasz. Odpowiem konkretnymi wnioskami, a nie szablonową ofertą.',
        cta: 'Porozmawiajmy',
    },
};

const en: HomeContent = {
    meta: {
        title: 'Adamczyk.TOP — SEO consultant for businesses in the US, Spain and Poland',
        description:
            'SEO audits, search strategy, technical SEO, content and link building. One person accountable for results — in English, Spanish and Polish.',
    },
    hero: {
        eyebrow: 'SEO consultant',
        title: ['SEO that', 'moves revenue,', 'not reports.'],
        accent: 1,
        lede: 'Audits, strategy, technical SEO, content and link building — run by one person who owns the outcome.',
        primary: 'Free consultation',
        secondary: { label: 'See case studies', href: '/en/case-studies' },
        markets: {
            label: 'Markets',
            items: [
                { flag: 'us', label: 'USA' },
                { flag: 'es', label: 'Spain' },
                { flag: 'pl', label: 'Poland' },
            ],
        },
        portraitAlt: 'Adamczyk — SEO consultant',
    },
    clients: { title: 'Experience from projects for' },
    services: {
        eyebrow: 'Services',
        title: 'Five areas. One goal: traffic that sells.',
        lede: 'Every project starts with a diagnosis. Then I combine only the services that will actually move the needle.',
        more: 'All services',
    },
    approach: {
        eyebrow: 'How I work',
        title: 'From diagnosis to growth. No guesswork.',
        steps: [
            { title: 'Audit', text: 'I review tech, content, links and competitors. You get a list of issues ranked by impact.' },
            { title: 'Strategy', text: 'I pick the keywords and pages that will bring customers and set the order of work.' },
            { title: 'Execution', text: 'Technical fixes, content and link building — done by me, or with your team, step by step.' },
            { title: 'Measurement', text: 'Every month I show what changed in traffic and leads, and what we do next.' },
        ],
    },
    about: {
        eyebrow: 'About me',
        title: 'One person. Full accountability.',
        text: 'I run SEO for companies in the US, Spain and Poland. No account managers, no juniors: the person you talk to is the person doing the work.',
        points: [
            { title: 'No middlemen', text: 'Direct contact with someone who knows your project inside out.' },
            { title: 'Three markets, three languages', text: 'English, Spanish and Polish — including international SEO and hreflang.' },
            { title: 'SEO down to the code', text: 'Migrations, performance and site development, all built for search.' },
        ],
        link: { label: 'More about me', href: '/en/about' },
        photoAlt: 'Adamczyk working on an SEO strategy',
    },
    expertise: {
        eyebrow: 'Expertise',
        title: 'I know your industry, market and tech stack.',
        lede: 'SEO for a clinic in Madrid looks nothing like SEO for a Shopify store in Texas. I tailor the strategy to all three.',
        more: 'All expertise',
    },
    cases: {
        eyebrow: 'Case studies',
        title: 'Projects I have worked on.',
        more: { label: 'All case studies', href: '/en/case-studies' },
    },
    calculator: {
        eyebrow: 'Link building calculator',
        title: 'Work out your link budget in 10 seconds.',
        text: 'Set your publication budget. I add 15% for writing and publishing the articles.',
        budget: 'Publication budget',
        fee: '15% fee',
        total: 'Total',
        currency: 'USD',
        numberLocale: 'en-US',
        range: { min: 300, max: 10000, step: 100, value: 2000 },
        link: { label: 'Full SEO calculator', href: '/en/calculator' },
    },
    testimonials: {
        eyebrow: 'Testimonials',
        title: 'What clients say.',
        pending: 'Testimonial coming soon.',
        items: people({
            'pawel-barton': 'SEO Lead, Lumo by Performance Media',
            'michal-nowak': 'Junior CEO, Borówkowy Gaj',
        }),
    },
    final: {
        eyebrow: 'Contact',
        title: "Let's see how much traffic you're handing to competitors.",
        text: "Tell me what you do and which market you're in. I'll reply with concrete findings, not a template offer.",
        cta: "Let's talk",
    },
};

const es: HomeContent = {
    meta: {
        title: 'Adamczyk.TOP — consultor SEO para empresas de España, EE. UU. y Polonia',
        description:
            'Auditorías SEO, posicionamiento, SEO técnico, contenidos y link building. Una sola persona responsable del resultado, en español, inglés y polaco.',
    },
    hero: {
        eyebrow: 'Consultor SEO',
        title: ['SEO que', 'genera ventas,', 'no informes.'],
        accent: 1,
        lede: 'Auditorías, estrategia, SEO técnico, contenidos y link building, llevados por una sola persona que responde del resultado.',
        primary: 'Consulta gratuita',
        secondary: { label: 'Ver casos de éxito', href: '/es/casos-de-exito' },
        markets: {
            label: 'Mercados',
            items: [
                { flag: 'es', label: 'España' },
                { flag: 'us', label: 'EE. UU.' },
                { flag: 'pl', label: 'Polonia' },
            ],
        },
        portraitAlt: 'Adamczyk, consultor SEO',
    },
    clients: { title: 'Experiencia en proyectos para' },
    services: {
        eyebrow: 'Servicios',
        title: 'Cinco áreas. Un objetivo: tráfico que vende.',
        lede: 'Cada proyecto empieza con un diagnóstico. Después combino solo los servicios que de verdad mueven el resultado.',
        more: 'Todos los servicios',
    },
    approach: {
        eyebrow: 'Cómo trabajo',
        title: 'Del diagnóstico al crecimiento. Sin adivinar.',
        steps: [
            { title: 'Auditoría', text: 'Reviso la técnica, el contenido, los enlaces y la competencia. Recibes los problemas ordenados por impacto.' },
            { title: 'Estrategia', text: 'Elijo las palabras clave y páginas que traerán clientes y fijo el orden del trabajo.' },
            { title: 'Implementación', text: 'Correcciones técnicas, contenidos y link building: los hago yo o guío a tu equipo paso a paso.' },
            { title: 'Medición', text: 'Cada mes te enseño qué ha cambiado en tráfico y contactos, y qué hacemos después.' },
        ],
    },
    about: {
        eyebrow: 'Sobre mí',
        title: 'Una persona. Toda la responsabilidad.',
        text: 'Hago SEO para empresas de España, EE. UU. y Polonia. Sin comerciales ni juniors: quien habla contigo es quien hace el trabajo.',
        points: [
            { title: 'Sin intermediarios', text: 'Contacto directo con alguien que conoce tu proyecto a fondo.' },
            { title: 'Tres mercados, tres idiomas', text: 'Español, inglés y polaco, también en SEO internacional y hreflang.' },
            { title: 'SEO desde el código', text: 'Migraciones, rendimiento y desarrollo web pensados para el buscador.' },
        ],
        link: { label: 'Más sobre mí', href: '/es/sobre-mi' },
        photoAlt: 'Adamczyk trabajando en una estrategia SEO',
    },
    expertise: {
        eyebrow: 'Especialidades',
        title: 'Conozco tu sector, tu mercado y tu tecnología.',
        lede: 'El SEO de una clínica en Madrid no se parece al de una tienda Shopify en Texas. Adapto la estrategia a los tres factores.',
        more: 'Todas las especialidades',
    },
    cases: {
        eyebrow: 'Casos de éxito',
        title: 'Proyectos en los que he trabajado.',
        more: { label: 'Todos los casos', href: '/es/casos-de-exito' },
    },
    calculator: {
        eyebrow: 'Calculadora de link building',
        title: 'Calcula tu presupuesto de enlaces en 10 segundos.',
        text: 'Indica el presupuesto para publicaciones. Le sumo un 15 % por redactar y publicar los artículos.',
        budget: 'Presupuesto de publicaciones',
        fee: 'Comisión 15 %',
        total: 'Total',
        currency: 'EUR',
        numberLocale: 'es-ES',
        range: { min: 300, max: 10000, step: 100, value: 2000 },
        link: { label: 'Calculadora SEO completa', href: '/es/calculadora' },
    },
    testimonials: {
        eyebrow: 'Opiniones',
        title: 'Lo que dicen los clientes.',
        pending: 'Opinión próximamente.',
        items: people({
            'pawel-barton': 'Líder SEO, Lumo by Performance Media',
            'michal-nowak': 'Junior CEO, Borówkowy Gaj',
        }),
    },
    final: {
        eyebrow: 'Contacto',
        title: 'Veamos cuánto tráfico le estás regalando a la competencia.',
        text: 'Cuéntame a qué te dedicas y en qué mercado trabajas. Te responderé con conclusiones concretas, no con una oferta de plantilla.',
        cta: 'Hablemos',
    },
};

export const home: Record<Locale, HomeContent> = { pl, en, es };
