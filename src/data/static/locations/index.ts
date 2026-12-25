import type { Locale } from '@configs/i18n';
import type { FlagCode } from '@static/navigation';
import { LOCATIONS } from './generated';
import { REGION_IN, REGION_NAMES } from './regions';
import type { CityRecord, CountryMap } from './types';

/*
 * Miasta i mapy krajów (Polska, Hiszpania, USA).
 * Dane: scripts/build-locations.mjs → generated.ts (Wikidata + granice regionów z GeoJSON).
 * Każde miasto ma stronę w każdym języku: <strona kraju>/<slug nazwy w danym języku>.
 */

export type { CityRecord, CountryMap } from './types';

export const COUNTRY_CODES: FlagCode[] = ['pl', 'es', 'us'];

export const countryMap = (code: FlagCode): CountryMap => LOCATIONS.countries[code];

export const slugify = (s: string) =>
    s
        .toLowerCase()
        .replace(/ł/g, 'l')
        .normalize('NFD')
        .replace(/[̀-ͯ]/g, '')
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '');

export interface City extends CityRecord {
    country: FlagCode;
    /** Nazwa i slug w bieżącym języku. */
    label: string;
    slug: string;
}

const withLocale = (country: FlagCode, locale: Locale) => (c: CityRecord): City => ({
    ...c,
    // Słupsk jest odrębnym powiatem, mimo że mieści się w nim siedziba powiatu słupskiego.
    unit: c.id === 'Q105048' ? null : c.unit,
    country,
    label: c.name[locale],
    slug: slugify(c.name[locale]),
});

/** Miasta kraju (od największego) z nazwą i slugiem w danym języku. */
export const citiesOf = (country: FlagCode, locale: Locale): City[] => countryMap(country).cities.map(withLocale(country, locale));

export interface Region {
    /** Nazwa z danych (generated.ts) – stały klucz regionu. */
    id: string;
    label: string;
    slug: string;
    /** Nazwa z przyimkiem, np. „w województwie mazowieckim”. */
    inRegion: string;
    /** Od największego. */
    cities: City[];
}

/** Regiony kraju, w których jest co najmniej jedno miasto – alfabetycznie. */
export const regionsOf = (country: FlagCode, locale: Locale): Region[] => {
    const groups = new Map<string, City[]>();
    citiesOf(country, locale).forEach((c) => groups.set(c.region, [...(groups.get(c.region) ?? []), c]));
    return [...groups]
        .map(([id, cities]) => {
            const label = REGION_NAMES[id]?.[locale] ?? id;
            return { id, label, slug: slugify(label), inRegion: REGION_IN[id]?.[locale] ?? label, cities };
        })
        .sort((a, b) => a.label.localeCompare(b.label, locale));
};

export const cityById = (id: string, locale: Locale): City | undefined => {
    for (const country of COUNTRY_CODES) {
        const c = countryMap(country).cities.find((x) => x.id === id);
        if (c) return withLocale(country, locale)(c);
    }
};

/** Odległość po łuku koła wielkiego (km). */
export const distanceKm = (a: { lat: number; lon: number }, b: { lat: number; lon: number }) => {
    const r = Math.PI / 180;
    const h =
        Math.sin(((b.lat - a.lat) * r) / 2) ** 2 +
        Math.cos(a.lat * r) * Math.cos(b.lat * r) * Math.sin(((b.lon - a.lon) * r) / 2) ** 2;
    return 2 * 6371 * Math.asin(Math.sqrt(h));
};

/** Najbliższe miasta z listy (np. Warszawa → Ząbki, Marki, Pruszków, Legionowo…). */
export const nearbyCities = (city: City, locale: Locale, limit = 8) =>
    citiesOf(city.country, locale)
        .filter((c) => c.id !== city.id)
        .map((c) => ({ city: c, km: Math.round(distanceKm(city, c)) }))
        .sort((a, b) => a.km - b.km)
        .slice(0, limit);

/** Miasta w menu: 8 największych na głównym rynku danej wersji językowej. */
export const MENU_MARKET: Record<Locale, FlagCode> = { pl: 'pl', en: 'us', es: 'es' };

/** Ręczne wyróżnienia w menu (kolejność = ważność); brak = 8 największych. */
export const MENU_CITIES: Partial<Record<FlagCode, string[]>> = {
    pl: ['Q270', 'Q31487', 'Q1799', 'Q268', 'Q1792', 'Q580', 'Q588', 'Q393'], // Warszawa, Kraków, Wrocław, Poznań, Gdańsk, Łódź, Katowice, Szczecin
    us: ['Q60', 'Q65', 'Q1297', 'Q16555', 'Q8652', 'Q16559', 'Q62', 'Q100'], // NYC, LA, Chicago, Houston, Miami, Austin, SF, Boston
    es: ['Q2807', 'Q1492', 'Q8818', 'Q8717', 'Q8851', 'Q8692', 'Q10305', 'Q11959'], // Madrid, Barcelona, Valencia, Sevilla, Málaga, Bilbao, Zaragoza, Alicante
};

export const menuCities = (locale: Locale): City[] => {
    const country = MENU_MARKET[locale];
    const all = citiesOf(country, locale);
    const ids = MENU_CITIES[country];
    return ids ? ids.map((id) => all.find((c) => c.id === id)!).filter(Boolean) : all.slice(0, 8);
};
