/**
 * Stopka „odsłaniana”: stoi przyklejona pod treścią, a treść odjeżdża do góry i ją odkrywa.
 *
 * Działa tylko, gdy stopka mieści się w oknie – inaczej część jej treści byłaby nieosiągalna
 * (wtedy stopka przewija się zwyczajnie). Skrypt ustawia `data-sticky` i `--footer-h`;
 * cały wygląd jest w CSS stopki.
 */
export function initStickyFooter(footer: HTMLElement) {
    const update = () => {
        const height = footer.offsetHeight;
        footer.style.setProperty('--footer-h', `${height}px`);
        footer.toggleAttribute('data-sticky', height <= window.innerHeight);
    };

    update();
    new ResizeObserver(update).observe(footer);

    // pasek przewijania w kolorze stopki, gdy jest ona widoczna (style w _base.css)
    new IntersectionObserver(([e]) => document.documentElement.toggleAttribute('data-footer-visible', e.intersectionRatio > 0.35), {
        threshold: [0, 0.35, 1],
    }).observe(footer);
    window.addEventListener('resize', update, { passive: true });
}
