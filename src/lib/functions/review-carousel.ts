const ROTATION_MS = 15_000;

// Kopie na obu końcach pozwalają przejść przez granicę listy o jedną kartę.
function edgeCopy(slide: HTMLElement) {
    const copy = slide.cloneNode(true) as HTMLElement;
    copy.inert = true;
    copy.setAttribute('aria-hidden', 'true');
    return copy;
}

export function initReviewCarousel(controls: HTMLElement) {
    const track = controls.parentElement?.querySelector<HTMLElement>('#reviews-track');
    const tabs = Array.from(controls.querySelectorAll<HTMLButtonElement>('[data-slide]'));
    if (!track || !controls.hidden || tabs.length < 2) return;

    const slides = Array.from(track.children) as HTMLElement[];
    const count = slides.length;
    const prev = controls.querySelector<HTMLButtonElement>('[data-prev]')!;
    const next = controls.querySelector<HTMLButtonElement>('[data-next]')!;
    const playback = controls.querySelector<HTMLButtonElement>('[data-playback]')!;
    const counter = controls.querySelector<HTMLElement>('[data-current]')!;
    const status = controls.querySelector<HTMLElement>('[data-status]')!;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    let active = -1;
    let visible = false;
    let paused = reduced.matches;
    let timer: number | undefined;

    const before = edgeCopy(slides[count - 1]);
    const after = edgeCopy(slides[0]);
    track.prepend(before);
    track.append(after);

    const sync = () => {
        const step = slides[0].offsetLeft;
        if (!step) return;
        const position = Math.round(track.scrollLeft / step) - 1;
        const index = (position + count) % count;

        // W chwili pełnego wyrównania kopii wracamy do identycznego oryginału.
        if (track.scrollLeft <= 0.5 || track.scrollLeft >= track.scrollWidth - track.clientWidth - 0.5) {
            track.scrollTo({ left: slides[index].offsetLeft, behavior: 'instant' });
        }
        if (index === active) return;
        active = index;
        tabs.forEach((tab, i) => tab.setAttribute('aria-current', String(i === index)));
        counter.textContent = String(index + 1).padStart(2, '0');
        status.textContent = tabs[index].getAttribute('aria-label');
    };

    const go = (index: number) => {
        const target = index < 0 ? before : index >= count ? after : slides[index];
        track.scrollTo({ left: target.offsetLeft, behavior: reduced.matches ? 'instant' : 'smooth' });
    };

    const restartTimer = () => {
        window.clearInterval(timer);
        if (!visible || paused || document.hidden) return;
        timer = window.setInterval(() => {
            status.setAttribute('aria-live', 'off');
            go(active + 1);
        }, ROTATION_MS);
    };

    const setPaused = (value: boolean) => {
        paused = value;
        const label = paused ? playback.dataset.play! : playback.dataset.pause!;
        playback.toggleAttribute('data-paused', paused);
        playback.setAttribute('aria-label', label);
        playback.title = label;
        restartTimer();
    };

    const manual = (index: number) => {
        status.setAttribute('aria-live', 'polite');
        restartTimer();
        go(index);
    };

    playback.addEventListener('click', () => setPaused(!paused));
    prev.addEventListener('click', () => manual(active - 1));
    next.addEventListener('click', () => manual(active + 1));
    tabs.forEach((tab, i) => tab.addEventListener('click', () => manual(i)));
    track.addEventListener('keydown', (event) => {
        if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
        switch (event.key) {
            case 'ArrowLeft': manual(active - 1); break;
            case 'ArrowRight': manual(active + 1); break;
            case 'Home': manual(0); break;
            case 'End': manual(count - 1); break;
            default: return;
        }
        event.preventDefault();
    });

    track.addEventListener('pointerdown', restartTimer);
    track.addEventListener('wheel', (event) => {
        if (event.deltaX) restartTimer();
    }, { passive: true });
    document.addEventListener('visibilitychange', restartTimer);
    reduced.addEventListener('change', () => setPaused(reduced.matches));
    new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
        restartTimer();
    }).observe(track);

    controls.hidden = false;
    track.classList.add('has-controls');
    track.scrollTo({ left: slides[0].offsetLeft, behavior: 'instant' });
    track.addEventListener('scroll', sync, { passive: true });
    new ResizeObserver(sync).observe(track);
    sync();
    setPaused(paused);
}
