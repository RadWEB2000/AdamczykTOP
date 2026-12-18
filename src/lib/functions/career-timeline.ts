/** Wypełnienie osi i aktywny etap podążają za linią czytania w oknie. */
export function initCareerTimeline(section: HTMLElement) {
    const year = section.querySelector<HTMLElement>('[data-career-year]');
    const steps = Array.from(section.querySelectorAll<HTMLElement>('[data-period]'));
    if (!year || !steps.length) return;

    const motion = matchMedia('(prefers-reduced-motion: no-preference)');
    let frame = 0;
    let visible = false;
    let active = -2; // -1 oznacza pozycję przed pierwszym punktem.
    let transition: Animation | undefined;

    const update = () => {
        frame = 0;
        const cursor = window.innerHeight * 0.56;
        const markerOffset = section.querySelector<HTMLElement>('.date')!.offsetHeight / 2;
        const tops = steps.map((step) => step.getBoundingClientRect().top + markerOffset);
        const next = tops.findIndex((top) => top > cursor);
        const index = next === -1 ? steps.length - 1 : next - 1;

        if (index !== active) {
            steps.forEach((step, i) => {
                step.dataset.state = i === index ? 'active' : i < index ? 'past' : 'next';
                step.style.setProperty('--progress', i < index ? '1' : '0');
            });
            const label = steps[Math.max(index, 0)].dataset.period!;
            if (year.textContent !== label) {
                transition?.cancel();
                year.textContent = label;
                transition = year.animate(
                    [{ opacity: 0, transform: `translateY(${index > active ? 20 : -20}px)` }, { opacity: 1, transform: 'translateY(0)' }],
                    { duration: 380, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' },
                );
            }
            active = index;
        }

        if (index >= 0 && next !== -1) {
            const progress = (cursor - tops[index]) / (tops[next] - tops[index]);
            steps[index].style.setProperty('--progress', progress.toFixed(4));
        }
    };

    const schedule = () => {
        if (motion.matches && visible && !frame) frame = requestAnimationFrame(update);
    };

    const sync = () => {
        if (motion.matches && visible) {
            window.addEventListener('scroll', schedule, { passive: true });
            window.addEventListener('resize', schedule);
            schedule();
        } else {
            window.removeEventListener('scroll', schedule);
            window.removeEventListener('resize', schedule);
            cancelAnimationFrame(frame);
            frame = 0;
        }

        if (!motion.matches) {
            transition?.cancel();
            active = -2;
            year.textContent = '';
            steps.forEach((step) => {
                delete step.dataset.state;
                step.style.removeProperty('--progress');
            });
        }
    };

    const observer = new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
        sync();
    });
    observer.observe(section);
    new ResizeObserver(schedule).observe(section);
    motion.addEventListener('change', sync);
}
