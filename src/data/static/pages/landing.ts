import type { Locale } from '@configs/i18n';
import type { FlagCode } from '@static/navigation';

/*
 * Teksty szablonów stron usług i specjalizacji (PL / EN / ES).
 * Nazwy, adresy i opisy hubów pochodzą z `navigation.ts` – tu są tylko szablony.
 * Znaczniki w tekstach: {name} – nazwa strony, {parent} – usługa nadrzędna.
 *
 * DUMMY: leady, FAQ i opisy meta to treści przykładowe – do podmiany na docelowe.
 * Własny tekst dla konkretnej strony: plik Markdown w src/content/pages/<adres>.md (kolekcja `pages`).
 */

export type TopicKind = 'industry' | 'business' | 'country' | 'city' | 'platform' | 'tech';
export type GroupKind = 'industries' | 'business' | 'locations' | 'technologies';

export interface Faq {
    q: string;
    a: string;
}

interface PageText {
    eyebrow: string;
    title: string;
    lede: string;
    metaTitle: string;
    metaDescription: string;
}

export interface LandingContent {
    cta: string;
    servicesIndex: PageText & { faq: Faq[] };
    expertiseIndex: PageText;
    groups: Record<GroupKind, Omit<PageText, 'title'>>;
    service: Omit<PageText, 'title' | 'lede'> & { scope: string; faq: Faq[] };
    subservice: Omit<PageText, 'title' | 'eyebrow'> & { siblings: string; faq: Faq[] };
    topics: Record<TopicKind, PageText>;
    /** Lead stron państw – odmiana nazwy kraju bywa nieregularna. */
    countryLede: Record<FlagCode, string>;
    topicFaq: Faq[];
    sections: {
        services: string;
        servicesLede: string;
        cases: string;
        faq: string;
        countries: string;
        cities: string;
        platforms: string;
        technologies: string;
        expertise: string;
    };
}

/* ───────────────────────── PL ───────────────────────── */

const pl: LandingContent = {
    cta: 'Bezpłatna konsultacja',
    servicesIndex: {
        eyebrow: 'Usługi SEO',
        title: 'Usługi',
        lede: 'Diagnoza, strategia, wdrożenia i treści — jedna osoba odpowiedzialna za wynik w Polsce, Hiszpanii i USA.',
        metaTitle: 'Usługi SEO: audyty, pozycjonowanie, SEO techniczne | Adamczyk.TOP',
        metaDescription: 'Audyty SEO, pozycjonowanie, SEO techniczne, content marketing i link building — dla firm z Polski, Hiszpanii i USA.',
        faq: [
            {
                q: 'Kiedy wybrać konsultację, a kiedy audyt SEO?',
                a: 'Jeśli masz konkretne pytanie, na przykład o zmianę adresów w sklepie, zacznij od konsultacji. Gdy ruch spada i nie wiesz dlaczego, audyt pomoże ustalić przyczynę i kolejność poprawek.',
            },
            {
                q: 'Czy mogę zamówić sam audyt?',
                a: 'Tak. Otrzymasz listę problemów, priorytety i wskazówki do wdrożenia. Zmiany możesz wprowadzić ze swoim zespołem.',
            },
            {
                q: 'Od czego zależy koszt SEO?',
                a: 'Przy wycenie biorę pod uwagę wielkość serwisu, rynki, na których działasz, i podział prac. Jeśli Twój zespół przygotuje treści lub wdroży poprawki techniczne, uwzględnię to w wycenie.',
            },
            {
                q: 'Co przygotować przed pierwszą rozmową?',
                a: 'Podeślij adres strony i napisz, do kogo chcesz dotrzeć. Przyda się też konkretny cel, na przykład więcej zapytań o wybraną usługę w Twoim mieście.',
            },
        ],
    },
    expertiseIndex: {
        eyebrow: 'Specjalizacje',
        title: 'Specjalizacje',
        lede: 'Twoja branża, rynek i technologia — strategia SEO, która uwzględnia wszystkie trzy.',
        metaTitle: 'Specjalizacje SEO: branże, lokalizacje, technologie | Adamczyk.TOP',
        metaDescription: 'SEO dopasowane do branży, typu biznesu, rynku i platformy, na której działa Twoja strona.',
    },
    groups: {
        industries: {
            eyebrow: 'Specjalizacje',
            lede: 'Każda branża ma inne zapytania, sezonowość i konkurencję. Zobacz, w jakich obszarach pracuję.',
            metaTitle: 'SEO dla branż | Adamczyk.TOP',
            metaDescription: 'Pozycjonowanie dopasowane do specyfiki branży: medycyna, prawo, nieruchomości, przemysł, turystyka.',
        },
        business: {
            eyebrow: 'Specjalizacje',
            lede: 'Sklep internetowy, firma lokalna czy B2B — każdy model biznesu potrzebuje innej strategii SEO.',
            metaTitle: 'SEO dla typów biznesu | Adamczyk.TOP',
            metaDescription: 'SEO dla sklepów internetowych, firm lokalnych, B2B i SaaS oraz marek osobistych.',
        },
        locations: {
            eyebrow: 'Specjalizacje',
            lede: 'Pozycjonowanie w Polsce, Hiszpanii i USA — lokalnie w miastach i na całym rynku.',
            metaTitle: 'SEO w Polsce, Hiszpanii i USA — lokalizacje | Adamczyk.TOP',
            metaDescription: 'SEO lokalne i krajowe: Polska, Hiszpania, USA oraz największe miasta.',
        },
        technologies: {
            eyebrow: 'Specjalizacje',
            lede: 'Znam ograniczenia i możliwości popularnych platform — od WordPressa po headless CMS.',
            metaTitle: 'SEO dla platform i technologii | Adamczyk.TOP',
            metaDescription: 'SEO dla WordPress, WooCommerce, Shopify, PrestaShop, Next.js, Astro i innych platform.',
        },
    },
    service: {
        eyebrow: 'Usługa SEO',
        scope: 'Zakres usługi',
        metaTitle: '{name} — usługi SEO | Adamczyk.TOP',
        metaDescription: '{name}: {description}',
        faq: [
            // DUMMY
            { q: 'Od czego zaczyna się współpraca?', a: 'Od krótkiej rozmowy i analizy strony. Na tej podstawie proponuję zakres prac i priorytety.' },
            { q: 'Jak szybko widać efekty?', a: 'Pierwsze zmiany techniczne działają w ciągu tygodni, a wzrost widoczności buduje się zwykle w perspektywie kilku miesięcy.' },
            { q: 'Czy pracujesz na rynkach zagranicznych?', a: 'Tak — prowadzę projekty w Polsce, Hiszpanii i USA, w językach tych rynków.' },
        ],
    },
    subservice: {
        lede: '{name} jako część usługi „{parent}”. Zakres dopasowuję do strony, rynku i celów biznesowych.',
        siblings: 'Inne usługi w obszarze „{parent}”',
        metaTitle: '{name} | Adamczyk.TOP',
        metaDescription: '{name} — część usługi „{parent}”. SEO dla firm z Polski, Hiszpanii i USA.',
        faq: [
            // DUMMY
            { q: 'Czy mogę zamówić tylko tę usługę?', a: 'Tak. Usługi da się realizować osobno albo jako część większego projektu SEO.' },
            { q: 'Ile to kosztuje?', a: 'Wycena zależy od wielkości strony i zakresu. Po krótkiej analizie podaję konkretną kwotę.' },
        ],
    },
    topics: {
        industry: {
            eyebrow: 'Branża',
            title: '{name}',
            lede: 'SEO dla branży „{name}”: strategia, treści i technika dopasowane do tego, jak szukają Twoi klienci.',
            metaTitle: 'SEO dla branży {name} | Adamczyk.TOP',
            metaDescription: 'Pozycjonowanie stron w branży {name}. Strategia, treści i SEO techniczne.',
        },
        business: {
            eyebrow: 'Typ biznesu',
            title: '{name}',
            lede: 'SEO dla modelu „{name}” — priorytety, które naprawdę przekładają się na sprzedaż i zapytania.',
            metaTitle: 'SEO: {name} | Adamczyk.TOP',
            metaDescription: 'Pozycjonowanie dla modelu biznesu: {name}. Strategia dopasowana do sposobu sprzedaży.',
        },
        country: {
            eyebrow: 'Państwo',
            title: '{name}',
            lede: '',
            metaTitle: 'SEO {name} — pozycjonowanie na rynku | Adamczyk.TOP',
            metaDescription: 'Pozycjonowanie stron i sklepów na rynku: {name}. Treści i SEO techniczne w lokalnym języku.',
        },
        city: {
            eyebrow: 'Miasto',
            title: 'Pozycjonowanie lokalne {location}',
            lede: 'Pomagam firmom {fromCity} docierać do klientów przez wyszukiwarkę i Mapy Google. Sprawdzam, jak szukają Twoich usług, porządkuję wizytówkę i rozwijam strony ofertowe.',
            metaTitle: 'Pozycjonowanie lokalne {location} | Adamczyk.TOP',
            metaDescription: 'Pozycjonowanie stron firm {market}. Audyt lokalnego SEO, optymalizacja Profilu Firmy w Google i treści dla klientów z okolicy.',
        },
        platform: {
            eyebrow: 'Platforma',
            title: '{name}',
            lede: 'SEO dla stron i sklepów na {name}: konfiguracja, szybkość, struktura i treści — bez walki z ograniczeniami platformy.',
            metaTitle: 'SEO {name} — pozycjonowanie stron na {name} | Adamczyk.TOP',
            metaDescription: 'Pozycjonowanie stron i sklepów na {name}. Audyt, optymalizacja techniczna i treści.',
        },
        tech: {
            eyebrow: 'Technologia',
            title: '{name}',
            lede: 'SEO dla projektów w {name}: renderowanie, szybkość, dane strukturalne i współpraca z zespołem deweloperskim.',
            metaTitle: 'SEO {name} — optymalizacja stron w {name} | Adamczyk.TOP',
            metaDescription: 'SEO techniczne dla stron zbudowanych w {name}: renderowanie, Core Web Vitals, dane strukturalne.',
        },
    },
    countryLede: {
        pl: 'Pozycjonowanie stron i sklepów w Polsce — treści, SEO techniczne i linki dopasowane do polskiego rynku.',
        es: 'Pozycjonowanie stron i sklepów w Hiszpanii — treści po hiszpańsku, SEO techniczne i linki z lokalnych serwisów.',
        us: 'Pozycjonowanie stron i sklepów w USA — strategia pod konkurencyjny rynek anglojęzyczny i SEO lokalne w stanach.',
    },
    topicFaq: [
        // DUMMY
        { q: 'Czy masz doświadczenie w obszarze „{name}”?', a: 'Tak — przed startem analizuję też konkurencję i zapytania specyficzne dla tego obszaru.' },
        { q: 'Jak wygląda pierwszy krok?', a: 'Krótka rozmowa i bezpłatna analiza strony. Potem proponuję zakres prac i priorytety.' },
        { q: 'Czy pracujesz zdalnie?', a: 'Tak, cała współpraca odbywa się zdalnie — niezależnie od miasta i kraju.' },
    ],
    sections: {
        services: 'Co mogę zrobić dla Twojej firmy',
        servicesLede: 'Pięć obszarów SEO — wybieram te, które realnie przesuną wynik.',
        cases: 'Powiązane case studies',
        faq: 'Najczęstsze pytania',
        countries: 'Państwa',
        cities: 'Miasta',
        platforms: 'Platformy',
        technologies: 'Technologie',
        expertise: 'Obszary specjalizacji',
    },
};

/* ───────────────────────── EN ───────────────────────── */

const en: LandingContent = {
    cta: 'Free consultation',
    servicesIndex: {
        eyebrow: 'SEO services',
        title: 'Services',
        lede: 'Diagnosis, strategy, implementation and content — one person accountable for results across the US, Spain and Poland.',
        metaTitle: 'SEO services: audits, strategy, technical SEO | Adamczyk.TOP',
        metaDescription: 'SEO audits, SEO strategy, technical SEO, content marketing and link building for businesses in the US, Spain and Poland.',
        faq: [
            {
                q: 'Do I need a consultation or an SEO audit?',
                a: 'Start with a consultation if you have a specific question, such as how to change product URLs. If traffic is dropping and you’re unsure why, an audit can help identify the cause and prioritize fixes.',
            },
            {
                q: 'Can I book a one-time audit?',
                a: 'Yes. You’ll get a prioritized list of issues and instructions your team can use to make the changes.',
            },
            {
                q: 'What affects the cost of SEO?',
                a: 'I base my quote on the size of your site, the markets you serve and how we split the work. If your team writes the content or handles technical fixes, I’ll factor that into the quote.',
            },
            {
                q: 'What should I prepare for our first call?',
                a: 'Send me your website address and tell me who you want to reach. A specific goal helps too, such as getting more inquiries about a particular service in your city.',
            },
        ],
    },
    expertiseIndex: {
        eyebrow: 'Expertise',
        title: 'Expertise',
        lede: 'Your industry, market and tech stack — an SEO strategy that accounts for all three.',
        metaTitle: 'SEO expertise: industries, locations, technologies | Adamczyk.TOP',
        metaDescription: 'SEO tailored to your industry, business type, market and the platform your site runs on.',
    },
    groups: {
        industries: {
            eyebrow: 'Expertise',
            lede: 'Every industry has different queries, seasonality and competition. See the areas I work in.',
            metaTitle: 'SEO by industry | Adamczyk.TOP',
            metaDescription: 'SEO built around your industry: healthcare, law, real estate, manufacturing, hospitality.',
        },
        business: {
            eyebrow: 'Expertise',
            lede: 'Online store, local business or B2B — every business model needs a different SEO strategy.',
            metaTitle: 'SEO by business type | Adamczyk.TOP',
            metaDescription: 'SEO for online stores, local businesses, B2B & SaaS companies and personal brands.',
        },
        locations: {
            eyebrow: 'Expertise',
            lede: 'SEO in the US, Spain and Poland — locally in cities and across whole markets.',
            metaTitle: 'SEO in the US, Spain and Poland — locations | Adamczyk.TOP',
            metaDescription: 'Local and national SEO: United States, Spain, Poland and their largest cities.',
        },
        technologies: {
            eyebrow: 'Expertise',
            lede: 'I know the limits and strengths of popular platforms — from WordPress to headless CMS.',
            metaTitle: 'SEO for platforms & technologies | Adamczyk.TOP',
            metaDescription: 'SEO for WordPress, WooCommerce, Shopify, Webflow, Next.js, Astro and more.',
        },
    },
    service: {
        eyebrow: 'SEO service',
        scope: 'What is included',
        metaTitle: '{name} — SEO services | Adamczyk.TOP',
        metaDescription: '{name}: {description}',
        faq: [
            // DUMMY
            { q: 'How does working together start?', a: 'With a short call and a review of your site. Based on that I propose the scope and priorities.' },
            { q: 'How soon will I see results?', a: 'Technical fixes take effect within weeks; visibility growth usually builds over several months.' },
            { q: 'Do you work on international markets?', a: 'Yes — I run projects in the US, Spain and Poland, in each market’s language.' },
        ],
    },
    subservice: {
        lede: '{name} as part of {parent}. The scope is tailored to your site, market and business goals.',
        siblings: 'Other services in {parent}',
        metaTitle: '{name} | Adamczyk.TOP',
        metaDescription: '{name} — part of {parent}. SEO for businesses in the US, Spain and Poland.',
        faq: [
            // DUMMY
            { q: 'Can I order just this service?', a: 'Yes. Services can be delivered on their own or as part of a larger SEO project.' },
            { q: 'How much does it cost?', a: 'Pricing depends on site size and scope. After a quick review I give you a specific quote.' },
        ],
    },
    topics: {
        industry: {
            eyebrow: 'Industry',
            title: '{name}',
            lede: 'SEO for {name}: strategy, content and technical work matched to how your customers search.',
            metaTitle: '{name} SEO | Adamczyk.TOP',
            metaDescription: 'SEO for {name} businesses. Strategy, content and technical SEO.',
        },
        business: {
            eyebrow: 'Business type',
            title: '{name}',
            lede: 'SEO for {name} — the priorities that actually turn into sales and leads.',
            metaTitle: 'SEO for {name} | Adamczyk.TOP',
            metaDescription: 'SEO for {name}. A strategy matched to how you sell.',
        },
        country: {
            eyebrow: 'Country',
            title: '{name}',
            lede: '',
            metaTitle: 'SEO in {name} | Adamczyk.TOP',
            metaDescription: 'SEO for websites and online stores in {name}. Content and technical SEO in the local language.',
        },
        city: {
            eyebrow: 'City',
            title: 'Local SEO in {name}',
            lede: 'Local SEO for businesses in {name}: Google Business Profile, local landing pages and content that brings in nearby customers.',
            metaTitle: '{name} SEO services | Adamczyk.TOP',
            metaDescription: 'Local SEO in {name}: Google Business Profile, local pages, content and link building.',
        },
        platform: {
            eyebrow: 'Platform',
            title: '{name}',
            lede: 'SEO for {name} sites and stores: configuration, speed, structure and content — without fighting the platform.',
            metaTitle: '{name} SEO | Adamczyk.TOP',
            metaDescription: 'SEO for {name} websites and stores. Audit, technical optimization and content.',
        },
        tech: {
            eyebrow: 'Technology',
            title: '{name}',
            lede: 'SEO for {name} projects: rendering, speed, structured data and working hand in hand with your dev team.',
            metaTitle: '{name} SEO | Adamczyk.TOP',
            metaDescription: 'Technical SEO for sites built with {name}: rendering, Core Web Vitals, structured data.',
        },
    },
    countryLede: {
        pl: 'SEO in Poland — content, technical SEO and links tailored to the Polish market.',
        es: 'SEO in Spain — Spanish-language content, technical SEO and links from local publishers.',
        us: 'SEO in the United States — a strategy for a competitive English-language market, plus local SEO state by state.',
    },
    topicFaq: [
        // DUMMY
        { q: 'Do you have experience with {name}?', a: 'Yes — before we start I also analyze competitors and the queries specific to this area.' },
        { q: 'What is the first step?', a: 'A short call and a free review of your site. Then I propose the scope and priorities.' },
        { q: 'Do you work remotely?', a: 'Yes, all work is remote — whatever your city or country.' },
    ],
    sections: {
        services: 'What I can do for your business',
        servicesLede: 'Five areas of SEO — I pick the ones that will actually move the needle.',
        cases: 'Related case studies',
        faq: 'Frequently asked questions',
        countries: 'Countries',
        cities: 'Cities',
        platforms: 'Platforms',
        technologies: 'Technologies',
        expertise: 'Areas of expertise',
    },
};

/* ───────────────────────── ES ───────────────────────── */

const es: LandingContent = {
    cta: 'Consulta gratuita',
    servicesIndex: {
        eyebrow: 'Servicios SEO',
        title: 'Servicios',
        lede: 'Diagnóstico, estrategia, implementación y contenidos: una sola persona responsable del resultado en España, EE. UU. y Polonia.',
        metaTitle: 'Servicios SEO: auditorías, posicionamiento, SEO técnico | Adamczyk.TOP',
        metaDescription: 'Auditorías SEO, posicionamiento web, SEO técnico, marketing de contenidos y link building en España, EE. UU. y Polonia.',
        faq: [
            {
                q: '¿Me conviene una consulta o una auditoría SEO?',
                a: 'Si tienes una duda concreta, por ejemplo sobre cómo cambiar las URLs de los productos, empieza por una consulta. Si el tráfico baja y no sabes por qué, una auditoría ayuda a identificar la causa y decidir qué corregir primero.',
            },
            {
                q: '¿Puedo contratar solo una auditoría?',
                a: 'Sí. Recibirás una lista de problemas ordenados por prioridad y las indicaciones para que tu equipo pueda aplicar los cambios.',
            },
            {
                q: '¿De qué depende el coste del SEO?',
                a: 'Para calcular el presupuesto tengo en cuenta el tamaño de la web, los mercados en los que trabajas y el reparto de tareas. Si tu equipo redacta los contenidos o se encarga de los ajustes técnicos, lo tendré en cuenta.',
            },
            {
                q: '¿Qué preparo para la primera llamada?',
                a: 'Envíame la dirección de tu web y cuéntame a quién quieres llegar. También ayuda tener un objetivo concreto, por ejemplo recibir más consultas sobre un servicio en tu ciudad.',
            },
        ],
    },
    expertiseIndex: {
        eyebrow: 'Especialidades',
        title: 'Especialidades',
        lede: 'Tu sector, tu mercado y tu tecnología: una estrategia SEO que tiene en cuenta los tres.',
        metaTitle: 'Especialidades SEO: sectores, ubicaciones, tecnologías | Adamczyk.TOP',
        metaDescription: 'SEO adaptado a tu sector, tipo de negocio, mercado y plataforma.',
    },
    groups: {
        industries: {
            eyebrow: 'Especialidades',
            lede: 'Cada sector tiene sus búsquedas, su estacionalidad y su competencia. Mira en qué áreas trabajo.',
            metaTitle: 'SEO por sectores | Adamczyk.TOP',
            metaDescription: 'Posicionamiento adaptado a tu sector: salud, abogados, inmobiliarias, industria, turismo.',
        },
        business: {
            eyebrow: 'Especialidades',
            lede: 'Tienda online, negocio local o B2B: cada modelo de negocio necesita otra estrategia SEO.',
            metaTitle: 'SEO por tipo de negocio | Adamczyk.TOP',
            metaDescription: 'SEO para tiendas online, negocios locales, B2B y SaaS y marcas personales.',
        },
        locations: {
            eyebrow: 'Especialidades',
            lede: 'Posicionamiento en España, EE. UU. y Polonia: local en cada ciudad y en todo el mercado.',
            metaTitle: 'SEO en España, EE. UU. y Polonia — ubicaciones | Adamczyk.TOP',
            metaDescription: 'SEO local y nacional: España, Estados Unidos, Polonia y sus principales ciudades.',
        },
        technologies: {
            eyebrow: 'Especialidades',
            lede: 'Conozco los límites y ventajas de las plataformas más usadas: de WordPress a un CMS headless.',
            metaTitle: 'SEO para plataformas y tecnologías | Adamczyk.TOP',
            metaDescription: 'SEO para WordPress, WooCommerce, PrestaShop, Shopify, Next.js, Astro y más.',
        },
    },
    service: {
        eyebrow: 'Servicio SEO',
        scope: 'Qué incluye',
        metaTitle: '{name} — servicios SEO | Adamczyk.TOP',
        metaDescription: '{name}: {description}',
        faq: [
            // DUMMY
            { q: '¿Cómo empieza la colaboración?', a: 'Con una llamada corta y un análisis de tu web. A partir de ahí propongo el alcance y las prioridades.' },
            { q: '¿Cuándo se ven los resultados?', a: 'Los cambios técnicos actúan en semanas; el crecimiento de visibilidad suele construirse en varios meses.' },
            { q: '¿Trabajas en mercados internacionales?', a: 'Sí: llevo proyectos en España, EE. UU. y Polonia, en el idioma de cada mercado.' },
        ],
    },
    subservice: {
        lede: '{name} como parte de «{parent}». Adapto el alcance a tu web, tu mercado y tus objetivos.',
        siblings: 'Otros servicios de «{parent}»',
        metaTitle: '{name} | Adamczyk.TOP',
        metaDescription: '{name}: parte de «{parent}». SEO para empresas en España, EE. UU. y Polonia.',
        faq: [
            // DUMMY
            { q: '¿Puedo contratar solo este servicio?', a: 'Sí. Los servicios se pueden contratar por separado o como parte de un proyecto SEO más amplio.' },
            { q: '¿Cuánto cuesta?', a: 'Depende del tamaño de la web y del alcance. Tras un análisis rápido te doy un precio concreto.' },
        ],
    },
    topics: {
        industry: {
            eyebrow: 'Sector',
            title: '{name}',
            lede: 'SEO para el sector «{name}»: estrategia, contenidos y técnica adaptados a cómo buscan tus clientes.',
            metaTitle: 'SEO para {name} | Adamczyk.TOP',
            metaDescription: 'Posicionamiento web para el sector {name}. Estrategia, contenidos y SEO técnico.',
        },
        business: {
            eyebrow: 'Tipo de negocio',
            title: '{name}',
            lede: 'SEO para {name}: las prioridades que de verdad se convierten en ventas y contactos.',
            metaTitle: 'SEO para {name} | Adamczyk.TOP',
            metaDescription: 'SEO para {name}. Una estrategia adaptada a tu forma de vender.',
        },
        country: {
            eyebrow: 'País',
            title: '{name}',
            lede: '',
            metaTitle: 'SEO en {name} | Adamczyk.TOP',
            metaDescription: 'Posicionamiento de webs y tiendas online en {name}. Contenidos y SEO técnico en el idioma local.',
        },
        city: {
            eyebrow: 'Ciudad',
            title: 'SEO local en {name}',
            lede: 'SEO local para negocios de {name}: perfil de Google, páginas locales y contenidos que atraen a clientes de la zona.',
            metaTitle: 'Posicionamiento web en {name} | Adamczyk.TOP',
            metaDescription: 'SEO local en {name}: perfil de empresa en Google, páginas locales, contenidos y enlaces.',
        },
        platform: {
            eyebrow: 'Plataforma',
            title: '{name}',
            lede: 'SEO para webs y tiendas en {name}: configuración, velocidad, estructura y contenidos, sin pelearte con la plataforma.',
            metaTitle: 'SEO para {name} | Adamczyk.TOP',
            metaDescription: 'Posicionamiento de webs y tiendas en {name}. Auditoría, optimización técnica y contenidos.',
        },
        tech: {
            eyebrow: 'Tecnología',
            title: '{name}',
            lede: 'SEO para proyectos en {name}: renderizado, velocidad, datos estructurados y trabajo codo con codo con tu equipo.',
            metaTitle: 'SEO para {name} | Adamczyk.TOP',
            metaDescription: 'SEO técnico para webs hechas con {name}: renderizado, Core Web Vitals, datos estructurados.',
        },
    },
    countryLede: {
        pl: 'Posicionamiento en Polonia: contenidos, SEO técnico y enlaces adaptados al mercado polaco.',
        es: 'Posicionamiento en España: contenidos en español, SEO técnico y enlaces de medios locales.',
        us: 'Posicionamiento en Estados Unidos: estrategia para un mercado anglosajón muy competitivo y SEO local por estados.',
    },
    topicFaq: [
        // DUMMY
        { q: '¿Tienes experiencia en «{name}»?', a: 'Sí. Antes de empezar analizo también la competencia y las búsquedas propias de esta área.' },
        { q: '¿Cuál es el primer paso?', a: 'Una llamada corta y un análisis gratuito de tu web. Después propongo alcance y prioridades.' },
        { q: '¿Trabajas en remoto?', a: 'Sí, todo el trabajo es en remoto, sea cual sea tu ciudad o país.' },
    ],
    sections: {
        services: 'Qué puedo hacer por tu empresa',
        servicesLede: 'Cinco áreas de SEO: elijo las que de verdad mueven el resultado.',
        cases: 'Casos relacionados',
        faq: 'Preguntas frecuentes',
        countries: 'Países',
        cities: 'Ciudades',
        platforms: 'Plataformas',
        technologies: 'Tecnologías',
        expertise: 'Áreas de especialidad',
    },
};

export const landing: Record<Locale, LandingContent> = { pl, en, es };

/** Podstawia {name}, {parent}, {description} w szablonie. */
export const fillTemplate = (text: string, vars: Record<string, string>) =>
    text.replace(/\{(\w+)\}/g, (_, key: string) => vars[key] ?? '');
