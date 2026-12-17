import type { Locale } from '@configs/i18n';
import type { FlagCode } from '@static/navigation';

/*
 * Teksty stron lokalizacji (PL / EN / ES): mapa z listą miast na stronach państw i treść stron miast.
 * Znaczniki: {city}, {region}, {unit}, {country}, {pop}, {capital}, {km}, {near}, {n}.
 * Dłuższy opis państwa: src/content/pages/<język>/<adres strony państwa>.md (kolekcja `pages`).
 */

export interface LocationsText {
    explorer: {
        title: string;
        lede: string;
        search: string;
        all: string;
        sort: string;
        sortPop: string;
        sortAlpha: string;
        reset: string;
        count: string;
        empty: string;
        population: string;
        mapLabel: string;
    };
    /** Nazwa regionu i jednostki 2. rzędu w danym kraju. */
    levels: Record<FlagCode, { region: string; unit: string; noUnit: string; capital: string }>;
    city: {
        eyebrow: string;
        facts: { population: string; region: string; unit: string; distance: string; capitalHere: string; km: string };
        photo: string;
        nearTitle: string;
        nearLede: string;
        /** Akapity artykułu miasta: [nagłówek, akapity][] */
        article: [string, string[]][];
    };
    countryName: Record<FlagCode, string>;
}

const pl: LocationsText = {
    explorer: {
        title: 'Miasta na mapie',
        lede: 'Kliknij region na mapie albo skorzystaj z filtrów. Każde miasto ma stronę z informacjami o lokalnym SEO.',
        search: 'Szukaj miasta',
        all: 'Wszystkie',
        sort: 'Sortuj',
        sortPop: 'Wg liczby mieszkańców',
        sortAlpha: 'Alfabetycznie',
        reset: 'Wyczyść filtry',
        count: 'Miasta: {n}',
        empty: 'Brak miast dla wybranych filtrów.',
        population: 'mieszkańców',
        mapLabel: 'Mapa: {country}',
    },
    levels: {
        pl: { region: 'Województwo', unit: 'Powiat', noUnit: 'Miasto na prawach powiatu', capital: 'Warszawa' },
        es: { region: 'Wspólnota autonomiczna', unit: 'Prowincja', noUnit: '—', capital: 'Madryt' },
        us: { region: 'Stan', unit: 'Hrabstwo', noUnit: 'Miasto-hrabstwo', capital: 'Waszyngton' },
    },
    city: {
        eyebrow: 'Miasto · {region}',
        facts: { population: 'Mieszkańcy', region: 'Region', unit: 'Jednostka', distance: 'Od stolicy', capitalHere: 'Stolica kraju', km: '{km} km' },
        photo: 'Fot. {author}, {license}, Wikimedia Commons',
        nearTitle: 'Miasta w okolicy',
        nearLede: 'Najbliższe miasta, w których również prowadzę działania SEO — z odległością w linii prostej.',
        article: [
            [
                'Pozycjonowanie lokalne: {city}',
                [
                    '{city} to {popWords} mieszkańców i rynek, na którym klienci coraz częściej zaczynają od telefonu: „usługa + {city}”, „blisko mnie”, mapa Google. Wygrywają firmy, które mają dopracowaną wizytówkę, osobną stronę dla każdej usługi i lokalizacji oraz opinie, które odpowiadają na realne pytania klientów.',
                    'Strategię dla firm z miasta {city} układam pod konkretną dzielnicę i promień dojazdu, a nie pod cały region ({region}). Dzięki temu budżet trafia tam, gdzie są klienci, którzy mogą do Ciebie przyjść albo zamówić usługę.',
                ],
            ],
            [
                'Co robię dla firm z miasta {city}',
                [
                    'Zaczynam od audytu widoczności lokalnej: wizytówka Google, spójność danych NAP w katalogach, strony lokalne i konkurencja w wynikach mapy. Potem wdrażam poprawki techniczne, dane strukturalne LocalBusiness, treści pod frazy z nazwą miasta i dzielnic oraz linki z lokalnych serwisów.',
                    'Pracuję zdalnie — spotkania odbywają się online, a raporty dostajesz w formie konkretnej listy zmian i ich efektów.',
                ],
            ],
            [
                'Okolice i dojazd klientów',
                [
                    'Wiele firm z miasta {city} obsługuje też okoliczne miejscowości: {near}. Dla każdej z nich warto rozważyć osobną podstronę z realnymi informacjami — obszarem dojazdu, realizacjami i opiniami klientów stamtąd.',
                ],
            ],
        ],
    },
    countryName: { pl: 'Polska', es: 'Hiszpania', us: 'USA' },
};

const en: LocationsText = {
    explorer: {
        title: 'Cities on the map',
        lede: 'Click a region on the map or use the filters. Every city has a page with local SEO details.',
        search: 'Search cities',
        all: 'All',
        sort: 'Sort',
        sortPop: 'By population',
        sortAlpha: 'Alphabetically',
        reset: 'Clear filters',
        count: 'Cities: {n}',
        empty: 'No cities match the selected filters.',
        population: 'residents',
        mapLabel: 'Map: {country}',
    },
    levels: {
        pl: { region: 'Voivodeship', unit: 'County', noUnit: 'City with county rights', capital: 'Warsaw' },
        es: { region: 'Autonomous community', unit: 'Province', noUnit: '—', capital: 'Madrid' },
        us: { region: 'State', unit: 'County', noUnit: 'Independent / consolidated city', capital: 'Washington, D.C.' },
    },
    city: {
        eyebrow: 'City · {region}',
        facts: { population: 'Population', region: 'Region', unit: 'Admin unit', distance: 'From the capital', capitalHere: 'National capital', km: '{km} km' },
        photo: 'Photo: {author}, {license}, Wikimedia Commons',
        nearTitle: 'Nearby cities',
        nearLede: 'The closest cities where I also run SEO — with straight-line distance.',
        article: [
            [
                'Local SEO in {city}',
                [
                    '{city} has {popWords} residents, and local customers increasingly start on their phone: “service + {city}”, “near me”, Google Maps. The businesses that win have a polished Business Profile, a dedicated page for each service and location, and reviews that answer real customer questions.',
                    'For businesses in {city} I plan the strategy around specific neighborhoods and a realistic service radius, not the whole region ({region}). That way your budget reaches people who can actually visit you or book your service.',
                ],
            ],
            [
                'What I do for businesses in {city}',
                [
                    'I start with a local visibility audit: Google Business Profile, NAP consistency across directories, local landing pages and the competition in the map pack. Then I implement technical fixes, LocalBusiness structured data, content for city and neighborhood queries, and links from local publishers.',
                    'I work remotely — meetings happen online and reports come as a concrete list of changes and their impact.',
                ],
            ],
            [
                'Surrounding area',
                [
                    'Many businesses in {city} also serve nearby cities: {near}. Each of them deserves its own page with genuinely useful information — service area, projects and reviews from customers there.',
                ],
            ],
        ],
    },
    countryName: { pl: 'Poland', es: 'Spain', us: 'United States' },
};

const es: LocationsText = {
    explorer: {
        title: 'Ciudades en el mapa',
        lede: 'Haz clic en una región del mapa o usa los filtros. Cada ciudad tiene una página con información de SEO local.',
        search: 'Buscar ciudad',
        all: 'Todas',
        sort: 'Ordenar',
        sortPop: 'Por población',
        sortAlpha: 'Alfabéticamente',
        reset: 'Quitar filtros',
        count: 'Ciudades: {n}',
        empty: 'No hay ciudades con los filtros seleccionados.',
        population: 'habitantes',
        mapLabel: 'Mapa: {country}',
    },
    levels: {
        pl: { region: 'Voivodato', unit: 'Distrito (powiat)', noUnit: 'Ciudad con derechos de distrito', capital: 'Varsovia' },
        es: { region: 'Comunidad autónoma', unit: 'Provincia', noUnit: '—', capital: 'Madrid' },
        us: { region: 'Estado', unit: 'Condado', noUnit: 'Ciudad-condado', capital: 'Washington D. C.' },
    },
    city: {
        eyebrow: 'Ciudad · {region}',
        facts: { population: 'Habitantes', region: 'Región', unit: 'Unidad administrativa', distance: 'Desde la capital', capitalHere: 'Capital del país', km: '{km} km' },
        photo: 'Foto: {author}, {license}, Wikimedia Commons',
        nearTitle: 'Ciudades cercanas',
        nearLede: 'Las ciudades más próximas en las que también trabajo el SEO, con la distancia en línea recta.',
        article: [
            [
                'SEO local en {city}',
                [
                    '{city} tiene {popWords} habitantes, y cada vez más clientes empiezan la búsqueda en el móvil: «servicio + {city}», «cerca de mí», Google Maps. Ganan los negocios con un perfil de empresa cuidado, una página para cada servicio y ubicación, y reseñas que responden a preguntas reales.',
                    'Para negocios de {city} planifico la estrategia por barrios y por un radio de servicio realista, no para toda la región ({region}). Así el presupuesto llega a quien de verdad puede visitarte o contratar tu servicio.',
                ],
            ],
            [
                'Qué hago por los negocios de {city}',
                [
                    'Empiezo con una auditoría de visibilidad local: perfil de empresa en Google, coherencia de datos NAP en directorios, páginas locales y competencia en el mapa. Después implemento mejoras técnicas, datos estructurados LocalBusiness, contenidos para búsquedas con el nombre de la ciudad y los barrios, y enlaces de medios locales.',
                    'Trabajo en remoto: las reuniones son online y los informes llegan como una lista concreta de cambios y sus efectos.',
                ],
            ],
            [
                'Alrededores',
                [
                    'Muchos negocios de {city} atienden también localidades cercanas: {near}. Cada una merece su propia página con información útil de verdad: zona de servicio, trabajos realizados y reseñas de clientes de allí.',
                ],
            ],
        ],
    },
    countryName: { pl: 'Polonia', es: 'España', us: 'Estados Unidos' },
};

export const locationsText: Record<Locale, LocationsText> = { pl, en, es };

/** Stolice (id Wikidata) – do odległości „od stolicy”. */
export const CAPITALS: Record<FlagCode, string> = { pl: 'Q270', es: 'Q2807', us: 'Q61' };
