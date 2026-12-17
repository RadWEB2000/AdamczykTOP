import type { Locale } from '@configs/i18n';

/*
 * Treści stron usług (PL / EN / ES): wstęp /uslugi, wstępy hubów i krótkie opisy podusług.
 * Kolejność hubów i podusług = kolejność kolumn i linków w menu „Usługi” (navigation.ts).
 * Do redakcji: teksty są napisane jako punkt wyjścia – warto je dopasować do własnego stylu.
 */

export interface HubCopy {
    /** Dłuższy wstęp na stronie huba i na /uslugi (akapity). */
    intro: string[];
    /** Krótkie opisy podusług – w kolejności linków w menu. */
    subs: string[];
}

export interface ServicesCopy {
    index: {
        eyebrow: string;
        title: string;
        paragraphs: string[];
        /** Liczby przy wstępie (bez wymyślonych wyników – tylko fakty o ofercie). */
        facts: { value: string; label: string }[];
        hubCta: string;
    };
    hubs: HubCopy[];
    related: {
        eyebrow: string;
        title: string;
        parent: string;
        sibling: string;
        child: string;
        crossTitle: string;
        cross: string;
        all: string;
    };
    calculator: { eyebrow: string; title: string; text: string; seo: string; links: string };
    posts: { eyebrow: string; title: string; all: string };
    toc: string;
}

const pl: ServicesCopy = {
    index: {
        eyebrow: 'Jak pracuję',
        title: 'SEO jako proces, a nie pakiet godzin.',
        paragraphs: [
            'Każdy projekt zaczynam od diagnozy: sprawdzam, co blokuje widoczność strony, gdzie konkurencja zabiera ruch i które zmiany przyniosą efekt najszybciej. Dopiero potem dobieram usługi — czasem wystarczy audyt i kilka poprawek technicznych, czasem potrzebna jest pełna strategia z treściami i link buildingiem.',
            'Pracuję sam, więc za każdą rekomendacją stoi ta sama osoba, która ją wdraża i rozlicza. Prowadzę projekty po polsku, angielsku i hiszpańsku — dla firm z Polski, Hiszpanii i USA — a widoczność buduję zarówno w Google, jak i w odpowiedziach wyszukiwarek AI.',
        ],
        facts: [
            { value: '5', label: 'obszarów usług SEO' },
            { value: '3', label: 'rynki: Polska, Hiszpania, USA' },
            { value: '1', label: 'osoba odpowiedzialna za wynik' },
        ],
        hubCta: 'Szczegóły usługi',
    },
    hubs: [
        {
            intro: [
                'Audyt to mapa drogowa: pokazuje, co dokładnie ogranicza widoczność strony i w jakiej kolejności to naprawiać. Nie dostajesz stu stron zrzutów z narzędzi, tylko listę konkretnych problemów z priorytetami, szacowanym wpływem i instrukcją wdrożenia.',
                'Analizuję stronę technicznie, treściowo i na tle konkurencji. Gdy potrzebujesz drugiej opinii albo wsparcia zespołu, pracujemy w formie konsultacji.',
            ],
            subs: [
                'Pełny przegląd strony: technika, treści, linki i widoczność — z listą priorytetów do wdrożenia.',
                'Indeksacja, crawl budget, renderowanie, przekierowania i szybkość — wszystko, co widzą roboty.',
                'Kto zabiera Twój ruch, na jakie frazy i dlaczego — oraz gdzie są luki do zagospodarowania.',
                'Zgodność z WCAG i EAA: dostępność, która pomaga użytkownikom i porządkuje stronę pod SEO.',
                'Godziny konsultacji dla firm i zespołów: odpowiedzi, przeglądy wdrożeń i decyzje strategiczne.',
            ],
        },
        {
            intro: [
                'Pozycjonowanie to długofalowa praca nad widocznością na frazy, które sprowadzają klientów — nie tylko ruch. Strategię układam pod model biznesu: inaczej rośnie sklep internetowy, inaczej firma lokalna, a jeszcze inaczej marka wchodząca na nowy rynek.',
                'Coraz więcej zapytań kończy się odpowiedzią AI, a nie listą linków. Dlatego obok klasycznego SEO dbam o to, żeby Twoja marka była cytowana w AI Overviews, ChatGPT i Perplexity.',
            ],
            subs: [
                'Kategorie, filtry, karty produktów i linkowanie wewnętrzne — SEO, które przekłada się na sprzedaż.',
                'Wizytówka Google, strony lokalne i opinie — widoczność tam, gdzie szukają klienci z okolicy.',
                'Wersje językowe, hreflang i treści pisane pod lokalny rynek, a nie tłumaczone maszynowo.',
                'Optymalizacja pod wyszukiwarki AI: encje, dane strukturalne i treści, które modele chętnie cytują.',
            ],
        },
        {
            intro: [
                'SEO techniczne to fundament: jeśli roboty nie mogą sprawnie przejść, zrozumieć i zindeksować strony, najlepsze treści nie zadziałają. Zajmuję się kodem, architekturą informacji, szybkością i migracjami — tak, żeby strona była stabilna i przewidywalna dla wyszukiwarek.',
                'Pracuję bezpośrednio z deweloperami albo wdrażam zmiany samodzielnie. Znam popularne CMS-y, sklepy i frameworki — od WordPressa po Next.js i Astro.',
            ],
            subs: [
                'Zmiana domeny, CMS-a lub struktury adresów bez utraty ruchu — mapa przekierowań i kontrola po starcie.',
                'LCP, INP i CLS w normie: szybsza strona, lepsze doświadczenie i mocniejszy sygnał dla Google.',
                'Schema.org w JSON-LD: wyniki rozszerzone w Google i jednoznaczne informacje dla wyszukiwarek AI.',
                'Stały monitoring, poprawki i rozwój strony — SEO techniczne w modelu abonamentowym.',
            ],
        },
        {
            intro: [
                'Treści to najczęściej to, co odróżnia stronę widoczną od niewidocznej. Planuję je na podstawie danych: czego szukają Twoi klienci, na jakim etapie decyzji są i co już publikuje konkurencja.',
                'Piszę i redaguję teksty tak, żeby odpowiadały na pytania lepiej niż inne wyniki — z ekspertyzą, przykładami i strukturą, którą łatwo cytować także w odpowiedziach AI.',
            ],
            subs: [
                'Mapa tematów, klastry treści i kalendarz publikacji oparty na danych, a nie na intuicji.',
                'Artykuły i strony usług pisane pod intencję wyszukiwania — z ekspertyzą i jasną strukturą.',
                'Unikalne opisy kategorii i produktów, które sprzedają i pozycjonują się lepiej niż teksty producenta.',
                'Aktualizacja starych treści, które tracą pozycje — szybki zwrot przy niewielkim nakładzie.',
            ],
        },
        {
            intro: [
                'Link building buduje autorytet domeny — sygnał, który wciąż mocno wpływa na pozycje w konkurencyjnych branżach. Pozyskuję linki z serwisów tematycznie powiązanych z Twoją branżą, a nie z farm linków.',
                'Rozliczam się przejrzyście: budżet na publikacje plus prowizja za pisanie i obsługę. Ile to kosztuje, policzysz w kalkulatorze.',
            ],
            subs: [
                'Publikacje w serwisach branżowych i regionalnych — z treścią, która wnosi wartość, a nie tylko link.',
                'Odzyskiwanie utraconych i niepodlinkowanych wzmianek o marce — najtańsze linki, jakie istnieją.',
                'Analiza profilu linków i zrzekanie się szkodliwych odnośników, które mogą obniżać zaufanie do domeny.',
            ],
        },
    ],
    related: {
        eyebrow: 'Powiązane usługi',
        title: 'Co jeszcze może pomóc',
        parent: 'Obszar nadrzędny',
        sibling: 'Ten sam obszar',
        child: 'W zakresie',
        crossTitle: 'Usługi, które działają razem',
        cross: 'Działa w parze',
        all: 'Wszystkie usługi',
    },
    calculator: {
        eyebrow: 'Kalkulator',
        title: 'Sprawdź orientacyjny koszt, zanim napiszesz.',
        text: 'Dwa kalkulatory: budżet SEO dopasowany do wielkości strony, rynku i konkurencji oraz dokładny koszt link buildingu. Wynik możesz od razu wysłać jako zapytanie.',
        seo: 'Kalkulator SEO',
        links: 'Kalkulator link buildingu',
    },
    posts: { eyebrow: 'Blog', title: 'Przeczytaj więcej na ten temat', all: 'Wszystkie wpisy' },
    toc: 'Spis treści',
};

const en: ServicesCopy = {
    index: {
        eyebrow: 'How I work',
        title: 'SEO as a process, not a bundle of hours.',
        paragraphs: [
            'Every project starts with a diagnosis: what is holding your visibility back, where competitors take your traffic and which changes will pay off fastest. Only then do I pick the services — sometimes an audit and a handful of technical fixes are enough, sometimes you need a full strategy with content and link building.',
            'I work on my own, so the person behind every recommendation is the same person who implements and reports on it. I run projects in English, Spanish and Polish — for businesses in the US, Spain and Poland — and build visibility both in Google and in AI search answers.',
        ],
        facts: [
            { value: '5', label: 'SEO service areas' },
            { value: '3', label: 'markets: US, Spain, Poland' },
            { value: '1', label: 'person accountable for results' },
        ],
        hubCta: 'Service details',
    },
    hubs: [
        {
            intro: [
                'An audit is a roadmap: it shows exactly what limits your visibility and in which order to fix it. Instead of a hundred pages of tool screenshots you get a list of specific issues with priorities, expected impact and implementation notes.',
                'I review your site technically, content-wise and against competitors. When you need a second opinion or support for your team, we work through consulting.',
            ],
            subs: [
                'A full review — technical, content, links and visibility — with a prioritized list of fixes.',
                'Indexing, crawl budget, rendering, redirects and speed — everything search engine bots see.',
                'Who takes your traffic, for which queries and why — and where the gaps are.',
                'WCAG and EAA compliance: accessibility that helps users and tidies up your site for SEO.',
                'Consulting hours for companies and teams: answers, implementation reviews and strategic calls.',
            ],
        },
        {
            intro: [
                'SEO strategy is long-term work on visibility for the queries that bring customers — not just traffic. I build it around your business model: an online store grows differently than a local business or a brand entering a new market.',
                'More and more searches end with an AI answer instead of a list of links. So alongside classic SEO I make sure your brand gets cited in AI Overviews, ChatGPT and Perplexity.',
            ],
            subs: [
                'Categories, filters, product pages and internal linking — SEO that turns into sales.',
                'Google Business Profile, local pages and reviews — visibility where nearby customers search.',
                'Language versions, hreflang and content written for each market, not machine-translated.',
                'Optimization for AI search: entities, structured data and content that models like to cite.',
            ],
        },
        {
            intro: [
                'Technical SEO is the foundation: if bots cannot crawl, understand and index your site efficiently, even the best content will not perform. I handle code, information architecture, speed and migrations so your site is stable and predictable for search engines.',
                'I work directly with developers or implement changes myself. I know the popular CMSs, store platforms and frameworks — from WordPress to Next.js and Astro.',
            ],
            subs: [
                'Changing domain, CMS or URL structure without losing traffic — redirect maps and post-launch checks.',
                'LCP, INP and CLS within limits: a faster site, better experience and a stronger signal for Google.',
                'Schema.org in JSON-LD: rich results in Google and unambiguous facts for AI search engines.',
                'Ongoing monitoring, fixes and development — technical SEO on a retainer.',
            ],
        },
        {
            intro: [
                'Content is usually what separates a visible site from an invisible one. I plan it from data: what your customers search for, where they are in their decision and what competitors already publish.',
                'I write and edit so each page answers questions better than other results — with expertise, examples and a structure that is easy to cite in AI answers too.',
            ],
            subs: [
                'Topic maps, content clusters and a publishing calendar based on data, not guesswork.',
                'Articles and service pages written for search intent — with expertise and a clear structure.',
                'Unique category and product copy that sells and ranks better than manufacturer text.',
                'Updating old content that is losing rankings — a quick return on modest effort.',
            ],
        },
        {
            intro: [
                'Link building grows domain authority — a signal that still matters a lot in competitive niches. I earn links from sites related to your industry, not from link farms.',
                'Pricing is transparent: your publication budget plus a fee for writing and handling. Work out the cost in the calculator.',
            ],
            subs: [
                'Publications on industry and regional sites — with content that adds value, not just a link.',
                'Recovering lost and unlinked brand mentions — the cheapest links there are.',
                'Backlink profile review and disavowing harmful links that may erode trust in your domain.',
            ],
        },
    ],
    related: {
        eyebrow: 'Related services',
        title: 'What else can help',
        parent: 'Parent area',
        sibling: 'Same area',
        child: 'Included',
        crossTitle: 'Services that work together',
        cross: 'Works well with',
        all: 'All services',
    },
    calculator: {
        eyebrow: 'Calculator',
        title: 'Check a ballpark cost before you write.',
        text: 'Two calculators: an SEO budget based on site size, market and competition, and the exact cost of link building. You can send the result straight away as an inquiry.',
        seo: 'SEO cost calculator',
        links: 'Link building calculator',
    },
    posts: { eyebrow: 'Blog', title: 'Read more on this topic', all: 'All posts' },
    toc: 'Contents',
};

const es: ServicesCopy = {
    index: {
        eyebrow: 'Cómo trabajo',
        title: 'El SEO como proceso, no como bolsa de horas.',
        paragraphs: [
            'Cada proyecto empieza con un diagnóstico: qué frena la visibilidad de tu web, dónde te quita tráfico la competencia y qué cambios darán resultado antes. Solo entonces elijo los servicios: a veces basta una auditoría y unas cuantas correcciones técnicas; otras hace falta una estrategia completa con contenidos y link building.',
            'Trabajo solo, así que detrás de cada recomendación está la misma persona que la implementa y rinde cuentas. Llevo proyectos en español, inglés y polaco —para empresas de España, EE. UU. y Polonia— y trabajo la visibilidad tanto en Google como en las respuestas de los buscadores con IA.',
        ],
        facts: [
            { value: '5', label: 'áreas de servicios SEO' },
            { value: '3', label: 'mercados: España, EE. UU., Polonia' },
            { value: '1', label: 'persona responsable del resultado' },
        ],
        hubCta: 'Ver servicio',
    },
    hubs: [
        {
            intro: [
                'Una auditoría es una hoja de ruta: muestra exactamente qué limita tu visibilidad y en qué orden arreglarlo. En lugar de cien páginas de capturas de herramientas recibes una lista de problemas concretos con prioridades, impacto estimado e instrucciones.',
                'Analizo la web a nivel técnico, de contenidos y frente a la competencia. Si necesitas una segunda opinión o apoyo para tu equipo, trabajamos en formato de consultoría.',
            ],
            subs: [
                'Revisión completa: técnica, contenidos, enlaces y visibilidad, con una lista de prioridades.',
                'Indexación, presupuesto de rastreo, renderizado, redirecciones y velocidad: todo lo que ven los bots.',
                'Quién se lleva tu tráfico, con qué búsquedas y por qué, y dónde hay huecos que aprovechar.',
                'Cumplimiento de WCAG y EAA: accesibilidad que ayuda a los usuarios y ordena la web para el SEO.',
                'Horas de consultoría para empresas y equipos: respuestas, revisiones y decisiones estratégicas.',
            ],
        },
        {
            intro: [
                'El posicionamiento es un trabajo a largo plazo para ganar visibilidad en las búsquedas que traen clientes, no solo visitas. Diseño la estrategia según tu modelo de negocio: una tienda online crece de forma distinta a un negocio local o a una marca que entra en un mercado nuevo.',
                'Cada vez más búsquedas terminan en una respuesta de IA en lugar de una lista de enlaces. Por eso, junto al SEO clásico, trabajo para que tu marca aparezca citada en AI Overviews, ChatGPT y Perplexity.',
            ],
            subs: [
                'Categorías, filtros, fichas de producto y enlazado interno: SEO que se traduce en ventas.',
                'Perfil de empresa en Google, páginas locales y reseñas: visibilidad donde buscan los clientes cercanos.',
                'Versiones de idioma, hreflang y contenidos escritos para cada mercado, no traducidos a máquina.',
                'Optimización para buscadores con IA: entidades, datos estructurados y contenidos fáciles de citar.',
            ],
        },
        {
            intro: [
                'El SEO técnico es la base: si los bots no pueden rastrear, entender e indexar bien tu web, ni el mejor contenido funcionará. Me ocupo del código, la arquitectura de la información, la velocidad y las migraciones para que la web sea estable y previsible para los buscadores.',
                'Trabajo directamente con desarrolladores o implemento los cambios yo mismo. Conozco los CMS, plataformas de tienda y frameworks más usados: de WordPress a Next.js y Astro.',
            ],
            subs: [
                'Cambio de dominio, CMS o estructura de URL sin perder tráfico: mapa de redirecciones y control tras el lanzamiento.',
                'LCP, INP y CLS dentro de los límites: una web más rápida y una señal más fuerte para Google.',
                'Schema.org en JSON-LD: resultados enriquecidos en Google y datos inequívocos para los buscadores con IA.',
                'Monitorización, correcciones y desarrollo continuos: SEO técnico en formato de cuota mensual.',
            ],
        },
        {
            intro: [
                'El contenido suele ser lo que separa una web visible de una invisible. Lo planifico con datos: qué buscan tus clientes, en qué fase de decisión están y qué publica ya la competencia.',
                'Escribo y edito para que cada página responda mejor que los demás resultados, con experiencia, ejemplos y una estructura fácil de citar también en las respuestas de IA.',
            ],
            subs: [
                'Mapa de temas, clústeres de contenido y calendario editorial basado en datos.',
                'Artículos y páginas de servicio escritos para la intención de búsqueda, con estructura clara.',
                'Textos únicos de categorías y productos que venden y posicionan mejor que los del fabricante.',
                'Actualización de contenidos antiguos que pierden posiciones: retorno rápido con poco esfuerzo.',
            ],
        },
        {
            intro: [
                'El link building aumenta la autoridad del dominio, una señal que sigue pesando mucho en sectores competitivos. Consigo enlaces de webs relacionadas con tu sector, no de granjas de enlaces.',
                'El precio es transparente: tu presupuesto de publicaciones más una comisión por redacción y gestión. Calcula el coste en la calculadora.',
            ],
            subs: [
                'Publicaciones en medios sectoriales y regionales, con contenido que aporta valor y no solo un enlace.',
                'Recuperación de menciones de marca perdidas o sin enlace: los enlaces más baratos que existen.',
                'Revisión del perfil de enlaces y desautorización de enlaces dañinos que restan confianza al dominio.',
            ],
        },
    ],
    related: {
        eyebrow: 'Servicios relacionados',
        title: 'Qué más puede ayudar',
        parent: 'Área principal',
        sibling: 'Misma área',
        child: 'Incluido',
        crossTitle: 'Servicios que funcionan juntos',
        cross: 'Combina bien con',
        all: 'Todos los servicios',
    },
    calculator: {
        eyebrow: 'Calculadora',
        title: 'Consulta un coste orientativo antes de escribir.',
        text: 'Dos calculadoras: el presupuesto SEO según tamaño de la web, mercado y competencia, y el coste exacto del link building. Puedes enviar el resultado directamente como consulta.',
        seo: 'Calculadora SEO',
        links: 'Calculadora de link building',
    },
    posts: { eyebrow: 'Blog', title: 'Lee más sobre este tema', all: 'Todas las entradas' },
    toc: 'Índice',
};

export const servicesCopy: Record<Locale, ServicesCopy> = { pl, en, es };
