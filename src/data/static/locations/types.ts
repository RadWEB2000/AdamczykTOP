import type { Locale } from '@configs/i18n';
import type { FlagCode } from '@static/navigation';

/** Nazwa w każdym języku serwisu. */
export type Names = Record<Locale, string>;

export interface CityRecord {
    /** Identyfikator Wikidata – stały klucz miasta (łączy wersje językowe). */
    id: string;
    name: Names;
    /** Populacja wg Wikidata (`year` – rok pomiaru). */
    pop: number;
    year: number | null;
    lat: number;
    lon: number;
    /** Województwo / wspólnota autonomiczna / stan. */
    region: string;
    /** Powiat / prowincja / hrabstwo; null – miasto na prawach powiatu albo brak danych. */
    unit: Names | null;
    /** Położenie na mapie (układ viewBox mapy kraju). */
    x: number;
    y: number;
}

export interface CountryMap {
    width: number;
    height: number;
    regions: { name: string; d: string }[];
    cities: CityRecord[];
    /** Ramka wstawki (Wyspy Kanaryjskie). */
    inset: { x: number; y: number; w: number; h: number } | null;
}

export interface LocationsData {
    countries: Record<FlagCode, CountryMap>;
}
