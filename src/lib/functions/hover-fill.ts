/**
 * Tło wiersza „wlewa się” od strony, z której wjechał kursor (góra/dół),
 * i wycofuje w stronę, w którą kursor wyjechał.
 *
 * Użycie: wiersz `[data-hover-fill]` z dzieckiem `[data-hover-fill-bg]` (absolutne tło).
 * Animacja przez Web Animations API – płynna także przy szybkim przejeżdżaniu
 * po kolejnych wierszach (startuje od bieżącego stanu, bez przeskoków).
 */

const DURATION = 550;
const EASING = 'cubic-bezier(0.22, 1, 0.36, 1)';

const HIDDEN = {
    top: 'inset(0% 0% 100% 0%)',
    bottom: 'inset(100% 0% 0% 0%)',
};
const SHOWN = 'inset(0% 0% 0% 0%)';

type Side = keyof typeof HIDDEN;

/** Z której krawędzi (góra/dół) kursor wszedł lub wyszedł. */
const sideOf = (el: HTMLElement, event: MouseEvent): Side => {
    const rect = el.getBoundingClientRect();
    return event.clientY < rect.top + rect.height / 2 ? 'top' : 'bottom';
};

function bind(row: HTMLElement, reduced: MediaQueryList) {
    const bg = row.querySelector<HTMLElement>('[data-hover-fill-bg]');
    if (!bg) return;

    let animation: Animation | undefined;
    // sygnał dla CSS: tryb interaktywny (podusługi chowane do hovera)
    row.dataset.hoverFillReady = '';

    const play = (from: string, to: string) => {
        // w trakcie animacji – kontynuuj od bieżącego kształtu; po jej końcu – od właściwej krawędzi
        const current = animation?.playState === 'running' ? getComputedStyle(bg).clipPath : from;
        animation?.cancel();
        animation = bg.animate([{ clipPath: current }, { clipPath: to }], {
            duration: reduced.matches ? 0 : DURATION,
            easing: EASING,
            fill: 'forwards',
        });
    };

    row.addEventListener('mouseenter', (e) => play(HIDDEN[sideOf(row, e)], SHOWN));
    row.addEventListener('mouseleave', (e) => play(SHOWN, HIDDEN[sideOf(row, e)]));
    // klawiatura: wejście fokusem – wypełnienie od dołu
    row.addEventListener('focusin', () => !row.matches(':hover') && play(HIDDEN.bottom, SHOWN));
    row.addEventListener('focusout', (e) => {
        if (!row.contains(e.relatedTarget as Node) && !row.matches(':hover')) play(SHOWN, HIDDEN.bottom);
    });
}

export function initHoverFill(root: ParentNode = document) {
    if (!matchMedia('(hover: hover)').matches) return;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    root.querySelectorAll<HTMLElement>('[data-hover-fill]').forEach((row) => bind(row, reduced));
}
