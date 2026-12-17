/**
 * Zegary rynków: `<time data-clock="Europe/Warsaw">` dostaje bieżącą godzinę (HH:MM) w danej strefie.
 * Odświeżane równo z pełną minutą. Bez JS element zostaje pusty (CSS go ukrywa).
 */

import type { FlagCode } from '@static/navigation';

/** Strefa czasowa rynku (zegary w stopce i na stronie kontaktu). */
export const MARKET_TIME_ZONES: Record<FlagCode, string> = {
    pl: 'Europe/Warsaw',
    es: 'Europe/Madrid',
    us: 'America/New_York',
};

export function initMarketClocks(root: ParentNode = document) {
    const clocks = [...root.querySelectorAll<HTMLTimeElement>('[data-clock]')];
    if (!clocks.length) return;

    const formats = clocks.map(
        (el) =>
            new Intl.DateTimeFormat(document.documentElement.lang || undefined, {
                hour: '2-digit',
                minute: '2-digit',
                hourCycle: 'h23',
                timeZone: el.dataset.clock,
            }),
    );

    const tick = () => {
        const now = new Date();
        clocks.forEach((el, i) => {
            el.textContent = formats[i].format(now);
            el.dateTime = now.toISOString();
        });
    };

    tick();
    // pierwsze odświeżenie na początku kolejnej minuty, potem co minutę
    setTimeout(() => {
        tick();
        setInterval(tick, 60_000);
    }, 60_000 - (Date.now() % 60_000));
}
