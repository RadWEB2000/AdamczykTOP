import type { Locale } from '@configs/i18n';
import type { ClientType } from '@static/case-studies';

/*
 * Opisy platform i technologii (strony /specjalizacje/technologie/<slug>):
 * do czego służy platforma, typowe kwestie SEO i typy biznesu, do których pasuje najlepiej
 * (linki do stron „Typy biznesu” – np. PrestaShop → Sklepy internetowe).
 */

interface PlatformText {
    about: string;
    seo: string[];
}

export interface PlatformInfo {
    /** Typy biznesu, do których platforma pasuje najlepiej (kolejność = ważność). */
    fits: ClientType[];
    /** Pokrewne platformy (slugi). */
    related: string[];
    text: Record<Locale, PlatformText>;
}

export const PLATFORM_INFO: Record<string, PlatformInfo> = {
    wordpress: {
        fits: ['local', 'personal', 'b2b'],
        related: ['woocommerce', 'webflow', 'astro'],
        text: {
            pl: {
                about: 'WordPress to najpopularniejszy CMS na świecie — napędza strony firmowe, blogi, portale i (z WooCommerce) sklepy. Daje ogromną swobodę dzięki wtyczkom i motywom, ale ta swoboda łatwo zamienia się w wolną, przeładowaną stronę.',
                seo: ['Porządek we wtyczkach i motywie — mniej kodu, szybsze ładowanie', 'Konfiguracja Yoast / Rank Math bez duplikatów i pustych archiwów', 'Indeksacja tagów, autorów i stron załączników pod kontrolą', 'Dane strukturalne i linkowanie wewnętrzne dopasowane do treści'],
            },
            en: {
                about: 'WordPress is the most popular CMS in the world — it powers company sites, blogs, publishers and (with WooCommerce) online stores. Plugins and themes give huge flexibility, which easily turns into a slow, bloated site.',
                seo: ['A lean plugin and theme setup — less code, faster pages', 'Yoast / Rank Math configured without duplicates or empty archives', 'Tag, author and attachment pages kept out of the index', 'Structured data and internal linking that match your content'],
            },
            es: {
                about: 'WordPress es el CMS más usado del mundo: mueve webs corporativas, blogs, medios y (con WooCommerce) tiendas online. Plugins y temas dan mucha libertad, que fácilmente se convierte en una web lenta y sobrecargada.',
                seo: ['Plugins y tema bajo control: menos código, carga más rápida', 'Yoast / Rank Math configurados sin duplicados ni archivos vacíos', 'Etiquetas, autores y adjuntos fuera del índice', 'Datos estructurados y enlazado interno acordes al contenido'],
            },
        },
    },
    woocommerce: {
        fits: ['ecommerce'],
        related: ['wordpress', 'shopify', 'prestashop'],
        text: {
            pl: {
                about: 'WooCommerce to sklep zbudowany na WordPressie — dobry wybór dla małych i średnich sklepów, które chcą łączyć sprzedaż z rozbudowanym blogiem. Wyzwaniem są wydajność przy dużym katalogu i filtry generujące tysiące adresów.',
                seo: ['Kontrola adresów z filtrów i sortowania (canonical, noindex, robots)', 'Szybkość koszyka i kart produktów przy rosnącym katalogu', 'Dane strukturalne Product i Offer z cenami i dostępnością', 'Opisy kategorii i linkowanie z bloga do produktów'],
            },
            en: {
                about: 'WooCommerce is a store built on WordPress — a good fit for small and mid-size shops that want to combine selling with a strong blog. The challenges are performance with a large catalog and filters that create thousands of URLs.',
                seo: ['Control over filter and sort URLs (canonical, noindex, robots)', 'Cart and product page speed as the catalog grows', 'Product and Offer structured data with price and availability', 'Category copy and links from the blog to products'],
            },
            es: {
                about: 'WooCommerce es una tienda construida sobre WordPress: buena opción para tiendas pequeñas y medianas que quieren combinar venta y un blog potente. Los retos son el rendimiento con catálogos grandes y los filtros que generan miles de URL.',
                seo: ['Control de URL de filtros y ordenación (canonical, noindex, robots)', 'Velocidad de carrito y fichas al crecer el catálogo', 'Datos estructurados Product y Offer con precio y disponibilidad', 'Textos de categoría y enlaces del blog a productos'],
            },
        },
    },
    shopify: {
        fits: ['ecommerce'],
        related: ['woocommerce', 'prestashop', 'webflow'],
        text: {
            pl: {
                about: 'Shopify to hostowana platforma sklepów — szybki start, stabilność i ogromny ekosystem aplikacji. Narzuca jednak sztywną strukturę adresów (/products/, /collections/) i ogranicza dostęp do części ustawień technicznych.',
                seo: ['Duplikaty produktów w ścieżkach kolekcji i ich kanonikalizacja', 'Aplikacje, które spowalniają motyw — audyt i odchudzenie', 'Rozbudowa danych strukturalnych ponad domyślny motyw', 'Wersje językowe i rynki (Shopify Markets) z poprawnym hreflang'],
            },
            en: {
                about: 'Shopify is a hosted store platform — fast to launch, stable and backed by a huge app ecosystem. It does, however, enforce a rigid URL structure (/products/, /collections/) and limits access to some technical settings.',
                seo: ['Product duplicates under collection paths and their canonicals', 'Apps that slow the theme down — audit and slimming', 'Structured data beyond what the default theme provides', 'Languages and markets (Shopify Markets) with correct hreflang'],
            },
            es: {
                about: 'Shopify es una plataforma de tiendas alojada: arranque rápido, estabilidad y un gran ecosistema de apps. Pero impone una estructura de URL rígida (/products/, /collections/) y limita parte de los ajustes técnicos.',
                seo: ['Productos duplicados en rutas de colecciones y sus canonical', 'Apps que ralentizan el tema: auditoría y limpieza', 'Datos estructurados más allá del tema por defecto', 'Idiomas y mercados (Shopify Markets) con hreflang correcto'],
            },
        },
    },
    prestashop: {
        fits: ['ecommerce', 'b2b'],
        related: ['woocommerce', 'shoper', 'idosell'],
        text: {
            pl: {
                about: 'PrestaShop to open-source’owy silnik sklepów internetowych, popularny w Europie — zwłaszcza w Polsce, Hiszpanii i Francji. Sprawdza się przy średnich i dużych katalogach oraz w sprzedaży wielojęzycznej, a dzięki modułom można go dopasować także do sprzedaży B2B.',
                seo: ['Przyjazne adresy bez identyfikatorów i kontrola duplikatów kombinacji', 'Nawigacja fasetowa (filtry) bez zaśmiecania indeksu', 'Szybkość: cache, obrazy i moduły obciążające szablon', 'Wersje językowe sklepu z poprawnym hreflang i tłumaczeniem adresów'],
            },
            en: {
                about: 'PrestaShop is an open-source e-commerce engine popular across Europe — especially in Poland, Spain and France. It handles mid-size and large catalogs and multilingual selling well, and modules let you adapt it to B2B sales too.',
                seo: ['Friendly URLs without IDs and control over combination duplicates', 'Faceted navigation (filters) that does not flood the index', 'Speed: caching, images and modules that weigh down the theme', 'Store language versions with correct hreflang and translated URLs'],
            },
            es: {
                about: 'PrestaShop es un motor de tiendas online de código abierto muy popular en Europa, sobre todo en España, Francia y Polonia. Funciona bien con catálogos medianos y grandes y en venta multilingüe, y con módulos se adapta también a la venta B2B.',
                seo: ['URL amigables sin ID y control de duplicados de combinaciones', 'Navegación facetada (filtros) sin saturar el índice', 'Velocidad: caché, imágenes y módulos que pesan en la plantilla', 'Versiones de idioma con hreflang correcto y URL traducidas'],
            },
        },
    },
    shoper: {
        fits: ['ecommerce'],
        related: ['idosell', 'prestashop', 'woocommerce'],
        text: {
            pl: {
                about: 'Shoper to polska platforma sklepów w modelu abonamentowym — szybki start, integracje z polskimi płatnościami, kurierami i marketplace’ami. Ograniczony dostęp do kodu sprawia, że SEO wymaga znajomości tego, co platforma pozwala zmienić.',
                seo: ['Struktura kategorii i adresów w granicach możliwości platformy', 'Unikalne opisy zamiast treści z hurtowni', 'Kontrola indeksacji filtrów i stron wyników wyszukiwania', 'Blog sklepu i linkowanie do kategorii'],
            },
            en: {
                about: 'Shoper is a Polish subscription store platform — quick to launch, integrated with Polish payments, couriers and marketplaces. Limited code access means SEO depends on knowing what the platform lets you change.',
                seo: ['Category and URL structure within the platform’s limits', 'Unique copy instead of wholesaler text', 'Index control for filters and search result pages', 'A store blog linking to categories'],
            },
            es: {
                about: 'Shoper es una plataforma polaca de tiendas por suscripción: arranque rápido e integraciones con pagos, mensajerías y marketplaces polacos. El acceso limitado al código obliga a conocer qué permite cambiar la plataforma.',
                seo: ['Estructura de categorías y URL dentro de los límites de la plataforma', 'Textos únicos en lugar de los del mayorista', 'Control de indexación de filtros y búsquedas internas', 'Blog de la tienda enlazando a categorías'],
            },
        },
    },
    idosell: {
        fits: ['ecommerce', 'b2b'],
        related: ['shoper', 'prestashop', 'shopify'],
        text: {
            pl: {
                about: 'IdoSell (dawniej IAI-Shop) to rozbudowana polska platforma dla średnich i dużych sklepów — z własnym systemem zarządzania sprzedażą, magazynem i obsługą wielu kanałów, także B2B. Dużo możliwości oznacza też dużo ustawień, które wpływają na SEO.',
                seo: ['Konfiguracja adresów, kanonicznych i paginacji w panelu', 'Duże katalogi: crawl budget i indeksacja wariantów', 'Szybkość szablonu i skryptów zewnętrznych', 'Wersje językowe i walutowe dla sprzedaży zagranicznej'],
            },
            en: {
                about: 'IdoSell (formerly IAI-Shop) is a feature-rich Polish platform for mid-size and large stores — with its own order, warehouse and multichannel management, B2B included. Many features also mean many settings that affect SEO.',
                seo: ['URL, canonical and pagination settings in the admin', 'Large catalogs: crawl budget and variant indexing', 'Template and third-party script speed', 'Language and currency versions for cross-border sales'],
            },
            es: {
                about: 'IdoSell (antes IAI-Shop) es una plataforma polaca muy completa para tiendas medianas y grandes, con gestión propia de pedidos, almacén y multicanal, también B2B. Muchas funciones implican muchos ajustes que afectan al SEO.',
                seo: ['Ajustes de URL, canonical y paginación en el panel', 'Catálogos grandes: presupuesto de rastreo e indexación de variantes', 'Velocidad de la plantilla y de scripts externos', 'Versiones de idioma y moneda para vender en el extranjero'],
            },
        },
    },
    redcart: {
        fits: ['ecommerce'],
        related: ['shoper', 'idosell', 'shopgold'],
        text: {
            pl: {
                about: 'RedCart to polska platforma sklepów w abonamencie, wybierana przez małe i średnie sklepy, którym zależy na prostym panelu i polskich integracjach.',
                seo: ['Meta dane i adresy kategorii oraz produktów', 'Unikalne opisy i treści kategorii', 'Kontrola duplikatów z filtrów i wariantów', 'Szybkość szablonu i grafik'],
            },
            en: {
                about: 'RedCart is a Polish subscription store platform chosen by small and mid-size shops that want a simple admin and Polish integrations.',
                seo: ['Meta data and URLs for categories and products', 'Unique product and category copy', 'Duplicate control for filters and variants', 'Template and image speed'],
            },
            es: {
                about: 'RedCart es una plataforma polaca de tiendas por suscripción, elegida por tiendas pequeñas y medianas que buscan un panel sencillo e integraciones polacas.',
                seo: ['Metadatos y URL de categorías y productos', 'Textos únicos de productos y categorías', 'Control de duplicados de filtros y variantes', 'Velocidad de la plantilla e imágenes'],
            },
        },
    },
    shopgold: {
        fits: ['ecommerce'],
        related: ['shoper', 'redcart', 'idosell'],
        text: {
            pl: {
                about: 'ShopGold to polskie oprogramowanie sklepów internetowych (również w wersji na własny serwer), cenione za rozbudowane funkcje sprzedażowe przy rozsądnym koszcie.',
                seo: ['Przyjazne adresy i przekierowania po zmianach w katalogu', 'Indeksacja filtrów, sortowania i wyszukiwarki', 'Opisy kategorii i produktów', 'Wydajność serwera i szablonu'],
            },
            en: {
                about: 'ShopGold is Polish online store software (also available self-hosted), valued for rich sales features at a reasonable cost.',
                seo: ['Friendly URLs and redirects after catalog changes', 'Indexing of filters, sorting and internal search', 'Category and product copy', 'Server and template performance'],
            },
            es: {
                about: 'ShopGold es un software polaco de tiendas online (también instalable en servidor propio), apreciado por sus funciones de venta a un coste razonable.',
                seo: ['URL amigables y redirecciones tras cambios en el catálogo', 'Indexación de filtros, ordenación y buscador', 'Textos de categorías y productos', 'Rendimiento del servidor y la plantilla'],
            },
        },
    },
    webflow: {
        fits: ['b2b', 'personal', 'local'],
        related: ['wordpress', 'astro', 'nextjs'],
        text: {
            pl: {
                about: 'Webflow to wizualny kreator stron dla zespołów marketingu i agencji — świetny do stron firmowych, landing page’y i stron SaaS. Generuje czysty kod, ale wymaga przemyślanej struktury kolekcji CMS i ustawień SEO na poziomie szablonów.',
                seo: ['Szablony kolekcji CMS z poprawnymi tytułami, opisami i schema', 'Struktura adresów i przekierowania 301', 'Lekkie animacje i interakcje bez spowalniania strony', 'Wersje językowe (Localization) z hreflang'],
            },
            en: {
                about: 'Webflow is a visual site builder for marketing teams and agencies — great for company sites, landing pages and SaaS sites. It outputs clean code but needs a well-planned CMS collection structure and template-level SEO settings.',
                seo: ['CMS collection templates with proper titles, descriptions and schema', 'URL structure and 301 redirects', 'Light animations and interactions that do not slow the page', 'Localization with hreflang'],
            },
            es: {
                about: 'Webflow es un constructor visual de webs para equipos de marketing y agencias: ideal para webs corporativas, landings y SaaS. Genera código limpio, pero exige una estructura de colecciones CMS bien pensada y ajustes SEO en las plantillas.',
                seo: ['Plantillas de colecciones con títulos, descripciones y schema correctos', 'Estructura de URL y redirecciones 301', 'Animaciones ligeras que no ralentizan la página', 'Localization con hreflang'],
            },
        },
    },
    strapi: {
        fits: ['b2b', 'ecommerce'],
        related: ['sanity', 'payload', 'nextjs'],
        text: {
            pl: {
                about: 'Strapi to headless CMS open-source — treści trzymane są w panelu, a front (np. Next.js, Astro) pobiera je przez API. Daje pełną swobodę projektowania, ale każdy element SEO trzeba świadomie zaprojektować w modelu treści.',
                seo: ['Pola SEO w modelu treści: tytuł, opis, canonical, obrazy OG', 'Generowanie mapy strony i przekierowań z danych CMS', 'Podgląd i publikacja bez duplikatów wersji roboczych', 'Dane strukturalne budowane z pól, a nie wpisywane ręcznie'],
            },
            en: {
                about: 'Strapi is an open-source headless CMS — content lives in the admin and the front end (e.g. Next.js, Astro) fetches it via API. It gives full design freedom, but every SEO element has to be designed into the content model.',
                seo: ['SEO fields in the content model: title, description, canonical, OG images', 'Sitemaps and redirects generated from CMS data', 'Previews and publishing without indexable drafts', 'Structured data built from fields, not typed by hand'],
            },
            es: {
                about: 'Strapi es un CMS headless de código abierto: el contenido vive en el panel y el front (p. ej. Next.js, Astro) lo obtiene por API. Da total libertad, pero cada elemento SEO debe diseñarse en el modelo de contenido.',
                seo: ['Campos SEO en el modelo: título, descripción, canonical, imágenes OG', 'Sitemaps y redirecciones generados desde el CMS', 'Vistas previas sin borradores indexables', 'Datos estructurados construidos desde campos'],
            },
        },
    },
    sanity: {
        fits: ['b2b', 'ecommerce', 'personal'],
        related: ['strapi', 'payload', 'nextjs'],
        text: {
            pl: {
                about: 'Sanity to headless CMS w chmurze z bardzo elastycznym modelem treści i edycją w czasie rzeczywistym. Popularny w projektach na Next.js i Astro, gdzie treść publikuje się na wielu kanałach.',
                seo: ['Schematy dokumentów z polami SEO i walidacją', 'Portable Text renderowany do semantycznego HTML', 'Obrazy z CDN Sanity w optymalnych formatach i rozmiarach', 'Przekierowania i mapa strony zarządzane z panelu'],
            },
            en: {
                about: 'Sanity is a cloud headless CMS with a very flexible content model and real-time editing. It is popular in Next.js and Astro projects where content is published across many channels.',
                seo: ['Document schemas with validated SEO fields', 'Portable Text rendered to semantic HTML', 'Sanity CDN images in optimal formats and sizes', 'Redirects and sitemaps managed from the studio'],
            },
            es: {
                about: 'Sanity es un CMS headless en la nube con un modelo de contenido muy flexible y edición en tiempo real. Es habitual en proyectos con Next.js y Astro que publican en muchos canales.',
                seo: ['Esquemas con campos SEO validados', 'Portable Text convertido en HTML semántico', 'Imágenes del CDN de Sanity en formatos y tamaños óptimos', 'Redirecciones y sitemap gestionados desde el estudio'],
            },
        },
    },
    payload: {
        fits: ['b2b', 'ecommerce'],
        related: ['strapi', 'sanity', 'nextjs'],
        text: {
            pl: {
                about: 'Payload to headless CMS w TypeScripcie, który można osadzić bezpośrednio w aplikacji Next.js. Wybierany przez zespoły deweloperskie, które chcą mieć panel i API w jednym repozytorium.',
                seo: ['Wtyczka SEO i pola meta w kolekcjach', 'Renderowanie po stronie serwera lub statycznie — bez treści ładowanej tylko w JS', 'Kontrola wersji roboczych i podglądów', 'Mapa strony i dane strukturalne z danych kolekcji'],
            },
            en: {
                about: 'Payload is a TypeScript headless CMS that can live directly inside a Next.js app. Dev teams pick it to keep the admin and API in one repository.',
                seo: ['SEO plugin and meta fields in collections', 'Server or static rendering — no content that only loads in JS', 'Control over drafts and previews', 'Sitemaps and structured data from collection data'],
            },
            es: {
                about: 'Payload es un CMS headless en TypeScript que puede vivir dentro de una app de Next.js. Lo eligen equipos que quieren panel y API en un solo repositorio.',
                seo: ['Plugin SEO y campos meta en colecciones', 'Renderizado en servidor o estático, sin contenido solo en JS', 'Control de borradores y vistas previas', 'Sitemap y datos estructurados desde las colecciones'],
            },
        },
    },
    astro: {
        fits: ['b2b', 'personal', 'local'],
        related: ['nextjs', 'html', 'sanity'],
        text: {
            pl: {
                about: 'Astro to framework do szybkich stron opartych na treści — domyślnie wysyła czysty HTML bez zbędnego JavaScriptu. Idealny do stron firmowych, blogów i dokumentacji, gdzie liczą się Core Web Vitals. (Ta strona też jest zbudowana w Astro).',
                seo: ['Generowanie statyczne i wyspy interaktywności tylko tam, gdzie trzeba', 'Kolekcje treści z walidacją pól SEO', 'Optymalizacja obrazów i fontów wbudowana w framework', 'Mapa strony, hreflang i dane strukturalne w layoutach'],
            },
            en: {
                about: 'Astro is a framework for fast content-driven sites — by default it ships plain HTML without unnecessary JavaScript. Ideal for company sites, blogs and docs where Core Web Vitals matter. (This site is built with Astro, too.)',
                seo: ['Static generation with interactive islands only where needed', 'Content collections with validated SEO fields', 'Built-in image and font optimization', 'Sitemaps, hreflang and structured data in layouts'],
            },
            es: {
                about: 'Astro es un framework para webs rápidas basadas en contenido: por defecto envía HTML limpio sin JavaScript innecesario. Ideal para webs corporativas, blogs y documentación donde importan las Core Web Vitals. (Esta web también está hecha con Astro).',
                seo: ['Generación estática con islas interactivas solo donde hace falta', 'Colecciones de contenido con campos SEO validados', 'Optimización de imágenes y fuentes integrada', 'Sitemap, hreflang y datos estructurados en los layouts'],
            },
        },
    },
    nextjs: {
        fits: ['b2b', 'ecommerce'],
        related: ['astro', 'payload', 'sanity'],
        text: {
            pl: {
                about: 'Next.js to framework React do aplikacji i stron — od serwisów SaaS po duże sklepy headless. Daje wybór renderowania (SSR, SSG, ISR), a od tego wyboru zależy, co faktycznie zobaczą roboty wyszukiwarek.',
                seo: ['Właściwy tryb renderowania dla każdego typu strony', 'Metadata API, canonical i hreflang w App Routerze', 'Rozmiar paczek JS i hydracja a INP', 'Dane strukturalne generowane po stronie serwera'],
            },
            en: {
                about: 'Next.js is a React framework for apps and sites — from SaaS products to large headless stores. It lets you choose rendering (SSR, SSG, ISR), and that choice decides what search bots actually see.',
                seo: ['The right rendering mode for each page type', 'Metadata API, canonical and hreflang in the App Router', 'JS bundle size, hydration and INP', 'Structured data generated on the server'],
            },
            es: {
                about: 'Next.js es un framework de React para apps y webs: de productos SaaS a grandes tiendas headless. Permite elegir el renderizado (SSR, SSG, ISR) y esa elección decide qué ven los bots.',
                seo: ['El modo de renderizado adecuado para cada tipo de página', 'Metadata API, canonical y hreflang en el App Router', 'Tamaño del JS, hidratación e INP', 'Datos estructurados generados en el servidor'],
            },
        },
    },
    laravel: {
        fits: ['b2b', 'ecommerce'],
        related: ['nextjs', 'html', 'strapi'],
        text: {
            pl: {
                about: 'Laravel to framework PHP do aplikacji i serwisów pisanych na zamówienie — portali, systemów rezerwacji, platform B2B. Pełna kontrola nad kodem oznacza, że SEO trzeba zaprojektować razem z zespołem od pierwszego sprintu.',
                seo: ['Routing i przyjazne adresy z obsługą przekierowań', 'Szablony Blade z kompletem meta i danych strukturalnych', 'Cache, kolejki i wydajność serwera', 'Mapy strony dla dużych, dynamicznych zbiorów danych'],
            },
            en: {
                about: 'Laravel is a PHP framework for custom apps and platforms — portals, booking systems, B2B platforms. Full control over the code means SEO has to be designed with the team from the first sprint.',
                seo: ['Routing, friendly URLs and redirect handling', 'Blade templates with complete meta and structured data', 'Caching, queues and server performance', 'Sitemaps for large, dynamic datasets'],
            },
            es: {
                about: 'Laravel es un framework PHP para aplicaciones y plataformas a medida: portales, sistemas de reservas, plataformas B2B. Con control total del código, el SEO debe diseñarse con el equipo desde el primer sprint.',
                seo: ['Rutas, URL amigables y redirecciones', 'Plantillas Blade con metadatos y datos estructurados completos', 'Caché, colas y rendimiento del servidor', 'Sitemaps para grandes conjuntos de datos dinámicos'],
            },
        },
    },
    html: {
        fits: ['local', 'personal'],
        related: ['astro', 'wordpress', 'webflow'],
        text: {
            pl: {
                about: 'Statyczne strony HTML (ręcznie kodowane albo z generatorów) są najszybsze i najbezpieczniejsze, ale każda zmiana wymaga edycji kodu. Dobrze sprawdzają się przy małych stronach firmowych i wizytówkach.',
                seo: ['Semantyczny HTML i hierarchia nagłówków', 'Ręcznie utrzymywana mapa strony i przekierowania', 'Dane strukturalne LocalBusiness / Organization', 'Rozbudowa o bloga bez utraty szybkości'],
            },
            en: {
                about: 'Static HTML sites (hand-coded or generated) are the fastest and safest, but every change means editing code. They work well for small company and brochure sites.',
                seo: ['Semantic HTML and heading hierarchy', 'Hand-maintained sitemap and redirects', 'LocalBusiness / Organization structured data', 'Adding a blog without losing speed'],
            },
            es: {
                about: 'Las webs HTML estáticas (a mano o generadas) son las más rápidas y seguras, pero cada cambio exige tocar código. Funcionan bien para webs corporativas pequeñas.',
                seo: ['HTML semántico y jerarquía de encabezados', 'Sitemap y redirecciones mantenidos a mano', 'Datos estructurados LocalBusiness / Organization', 'Añadir un blog sin perder velocidad'],
            },
        },
    },
};

/** Teksty sekcji strony platformy. */
export const platformSections: Record<Locale, { about: string; seo: string; fitsTitle: string; fitsLede: string; related: string; logos: string }> = {
    pl: {
        about: 'Do czego służy',
        seo: 'Na co zwracam uwagę w SEO',
        fitsTitle: 'Dla jakich firm',
        fitsLede: 'Typy biznesu, dla których ta platforma sprawdza się najlepiej.',
        related: 'Powiązane platformy',
        logos: 'Logotypy są znakami towarowymi ich właścicieli.',
    },
    en: {
        about: 'What it is used for',
        seo: 'What I focus on for SEO',
        fitsTitle: 'Best suited for',
        fitsLede: 'Business types this platform works best for.',
        related: 'Related platforms',
        logos: 'Logos are trademarks of their respective owners.',
    },
    es: {
        about: 'Para qué sirve',
        seo: 'En qué me fijo en SEO',
        fitsTitle: 'Para qué negocios',
        fitsLede: 'Tipos de negocio para los que mejor funciona esta plataforma.',
        related: 'Plataformas relacionadas',
        logos: 'Los logotipos son marcas registradas de sus propietarios.',
    },
};
