import type { AlpineComponent } from 'alpinejs';

/** Prowizja za napisanie i publikację artykułów (od budżetu na publikacje). */
export const LINK_FEE = 0.15;

interface LinkCalculatorState {
    budget: number;
    fee: number;
    total: number;
    fill: string;
    format(value: number): string;
}

interface LinkCalculatorOptions {
    value: number;
    min: number;
    max: number;
    currency: string;
    locale: string;
}

/**
 * Kalkulator link buildingu: budżet + 15%.
 * Użycie: x-data="linkCalculator({ value, min, max, currency, locale })"
 */
export default function linkCalculator(options: LinkCalculatorOptions): AlpineComponent<LinkCalculatorState> {
    const money = new Intl.NumberFormat(options.locale, {
        style: 'currency',
        currency: options.currency,
        maximumFractionDigits: 0,
    });

    return {
        budget: options.value,

        get fee() {
            return Math.round(this.budget * LINK_FEE);
        },

        get total() {
            return this.budget + this.fee;
        },

        /** Wypełnienie suwaka (0–100%) do tła toru. */
        get fill() {
            return `${((this.budget - options.min) / (options.max - options.min)) * 100}%`;
        },

        format(value: number) {
            return money.format(value);
        },
    };
}
