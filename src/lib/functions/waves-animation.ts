import gsap from 'gsap';

/**
 * Animacja tła „świec” (svg.waves): każda kolumna świec unosi się i opada po sinusoidzie,
 * a przesunięcie fazy między kolumnami daje falę biegnącą w poprzek wykresu.
 *
 * Parametry z data-* na <svg>: amplitude (px), speed, frequency (przesunięcie fazy na kolumnę).
 * Animacja stoi, gdy wykres jest poza ekranem, karta ukryta albo włączone ograniczenie ruchu.
 */

const instances = new Map<SVGSVGElement, () => void>();

function animateWaves(svg: SVGSVGElement) {
    const amplitude = Number(svg.dataset.amplitude ?? 16);
    const speed = Number(svg.dataset.speed ?? 2);
    const frequency = Number(svg.dataset.frequency ?? 0.035);

    if (svg.dataset.animated === 'false' || ![amplitude, speed, frequency].every(Number.isFinite)) return;

    // kolumny od lewej do prawej – kolejność decyduje o kierunku fali
    const columns = Array.from(svg.querySelectorAll<SVGGElement>(':scope > g'), (group) => {
        const { x, width } = group.getBBox();
        return { x: x + width / 2, setY: gsap.quickSetter(group, 'y', 'px') };
    }).sort((a, b) => a.x - b.x);

    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    let visible = false;
    let running = false;
    let phase = 0;

    const tick = (_time: number, delta: number) => {
        phase = (phase + delta * 0.001 * speed) % (2 * Math.PI);
        columns.forEach(({ setY }, i) => setY(Math.sin(phase - i * frequency) * amplitude));
    };

    const reset = () => columns.forEach(({ setY }) => setY(0));

    const sync = () => {
        const active = visible && !document.hidden && !motion.matches;
        if (active !== running) {
            running = active;
            active ? gsap.ticker.add(tick) : gsap.ticker.remove(tick);
        }
        if (motion.matches) reset();
    };

    const observer = new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
        sync();
    });
    observer.observe(svg);
    motion.addEventListener('change', sync);
    document.addEventListener('visibilitychange', sync);

    return () => {
        observer.disconnect();
        motion.removeEventListener('change', sync);
        document.removeEventListener('visibilitychange', sync);
        gsap.ticker.remove(tick);
        reset();
    };
}

export function initWaves() {
    document.querySelectorAll<SVGSVGElement>('svg.waves').forEach((svg) => {
        if (instances.has(svg)) return;
        const cleanup = animateWaves(svg);
        if (cleanup) instances.set(svg, cleanup);
    });
}

export function destroyWaves() {
    instances.forEach((cleanup) => cleanup());
    instances.clear();
}
