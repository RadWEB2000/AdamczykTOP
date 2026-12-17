import type { AlpineComponent } from 'alpinejs';

/*
 * Kalkulator budżetu SEO (komponent Alpine `seoCalculator`).
 * DUMMY: mnożniki i stawka bazowa są przykładowe – do podmiany na prawdziwy cennik.
 * Wynik = baza × wielkość strony × rynek × konkurencja × dodatki, podany jako przedział ±15%.
 */

/** DUMMY: wielkość strony (liczba podstron) → mnożnik. */
export const SEO_SIZES = [
    { label: '< 50', factor: 1 },
    { label: '50–500', factor: 1.5 },
    { label: '500–5k', factor: 2.2 },
    { label: '5k+', factor: 3.2 },
] as const;

/** DUMMY: rynek → mnożnik. */
export const SEO_MARKETS = { pl: 1, es: 1.15, us: 1.45 } as const;

/** DUMMY: konkurencja niska / średnia / wysoka → mnożnik. */
export const SEO_COMPETITION = [1, 1.35, 1.8] as const;

/** DUMMY: dopłaty procentowe za treści i link building. */
export const SEO_EXTRAS = { content: 0.4, links: 0.35 } as const;

type Market = keyof typeof SEO_MARKETS;

interface SeoCalculatorOptions {
    base: number;
    currency: string;
    locale: string;
    market: Market;
}

interface SeoCalculatorState {
    size: number;
    market: Market;
    competition: number;
    content: boolean;
    links: boolean;
    readonly estimate: number;
    readonly low: number;
    readonly high: number;
    format(value: number): string;
}

const round = (value: number) => Math.round(value / 50) * 50;

export const seoEstimate = (base: number, size: number, market: Market, competition: number, content: boolean, links: boolean) =>
    base *
    SEO_SIZES[size].factor *
    SEO_MARKETS[market] *
    SEO_COMPETITION[competition] *
    (1 + (content ? SEO_EXTRAS.content : 0) + (links ? SEO_EXTRAS.links : 0));

export default function seoCalculator(options: SeoCalculatorOptions): AlpineComponent<SeoCalculatorState> {
    const money = new Intl.NumberFormat(options.locale, { style: 'currency', currency: options.currency, maximumFractionDigits: 0 });

    return {
        size: 1,
        market: options.market,
        competition: 1,
        content: true,
        links: false,

        get estimate() {
            return seoEstimate(options.base, this.size, this.market, this.competition, this.content, this.links);
        },
        get low() {
            return round(this.estimate * 0.85);
        },
        get high() {
            return round(this.estimate * 1.15);
        },

        format(value) {
            return money.format(value);
        },
    };
}
