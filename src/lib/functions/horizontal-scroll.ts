/**
 * Przewijanie poziome sterowane pionowym scrollem.
 *
 * Sekcja `[data-hscroll]` dostaje wysokość 100svh + długość toru, a jej panel jest `sticky`.
 * Podczas przewijania tor `[data-hscroll-track]` przesuwa się w lewo; gdy dojdzie do końca,
 * strona przewija się dalej normalnie.
 *
 * Ustawia na sekcji: klasę `is-hscroll`, `--hscroll-len` (px) i `--hscroll-progress` (0–1).
 * Przy „ograniczeniu ruchu” efekt jest wyłączony – zostaje zwykły poziomy scroll toru.
 */
export function initHorizontalScroll(section: HTMLElement): () => void {
    const track = section.querySelector<HTMLElement>('[data-hscroll-track]');
    if (!track) return () => {};

    // Na niewysokich ekranach przypięty panel mógłby zasłonić podpisy pod cytatami.
    const nativeScroll = matchMedia('(prefers-reduced-motion: reduce), (max-height: 759px), (max-width: 720px)');
    let length = 0;
    let frame = 0;

    const update = () => {
        frame = 0;
        const rect = section.getBoundingClientRect();
        const distance = rect.height - window.innerHeight;
        const progress = distance > 0 ? Math.min(1, Math.max(0, -rect.top / distance)) : 0;
        track.style.translate = `${-progress * length}px 0`;
        section.style.setProperty('--hscroll-progress', progress.toFixed(4));
    };

    const onScroll = () => {
        if (!frame) frame = requestAnimationFrame(update);
    };

    const measure = () => {
        if (nativeScroll.matches) {
            cancelAnimationFrame(frame);
            frame = 0;
            section.classList.remove('is-hscroll');
            section.style.removeProperty('--hscroll-len');
            track.style.translate = '';
            window.removeEventListener('scroll', onScroll);
            return;
        }
        section.classList.add('is-hscroll');
        // Do prawej krawędzi ostatniej karty + prawy padding toru (scrollWidth go pomija).
        const last = track.lastElementChild as HTMLElement | null;
        const end = last ? last.offsetLeft + last.offsetWidth + parseFloat(getComputedStyle(track).paddingInlineEnd) : 0;
        length = Math.max(0, end - track.clientWidth);
        section.style.setProperty('--hscroll-len', `${length}px`);
        window.addEventListener('scroll', onScroll, { passive: true });
        update();
    };

    const observer = new ResizeObserver(measure);
    observer.observe(track);
    nativeScroll.addEventListener('change', measure);
    measure();

    return () => {
        observer.disconnect();
        nativeScroll.removeEventListener('change', measure);
        window.removeEventListener('scroll', onScroll);
        cancelAnimationFrame(frame);
    };
}
