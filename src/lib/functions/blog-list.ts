/** Filtruje i przestawia istniejące karty w kolejności czytania. Bez JS zostaje lista od najnowszych. */
export function initBlogList(root: HTMLElement) {
    const grid = root.querySelector<HTMLUListElement>('.blog__grid');
    if (!grid) return;

    const sort = root.querySelector<HTMLSelectElement>('.sort select');
    const filters = root.querySelector<HTMLElement>('.filters');
    const buttons = Array.from(root.querySelectorAll<HTMLButtonElement>('[data-tag]'));
    const more = root.querySelector<HTMLButtonElement>('.more');
    const clear = root.querySelector<HTMLButtonElement>('.reset');
    const count = root.querySelector<HTMLElement>('[role="status"] strong');
    const collator = new Intl.Collator(document.documentElement.lang, { numeric: true, sensitivity: 'base' });
    const entries = Array.from(grid.querySelectorAll<HTMLLIElement>(':scope > li'), (el) => ({
        el,
        title: el.dataset.title!,
        date: Number(el.dataset.date),
        tags: JSON.parse(el.dataset.tags!) as string[],
    }));

    const params = new URLSearchParams(location.search);
    const requested = params.getAll('tag');
    const selected = new Set(buttons.map((b) => b.dataset.tag!).filter((tag) => requested.includes(tag)));
    const order = params.get('sort') ?? 'newest';
    if (sort) {
        sort.value = Array.from(sort.options).some((o) => o.value === order) ? order : 'newest';
        sort.parentElement!.hidden = false;
    }
    if (filters) filters.hidden = false;

    // Po zmianie kategorii lub przejściu przez tag zachowaj kolejność wpisów.
    const links = root.querySelectorAll<HTMLAnchorElement>('.blog__tabs a, .post-tags a, .post__category');
    const updateSort = (target: URL) => {
        const value = sort?.value ?? order;
        if (['oldest', 'az', 'za'].includes(value)) target.searchParams.set('sort', value);
        else target.searchParams.delete('sort');
    };
    const updateLinks = () => {
        for (const link of links) {
            const target = new URL(link.href);
            updateSort(target);
            link.href = target.pathname + target.search + target.hash;
        }
    };

    const updateButtons = () => {
        const expanded = more?.getAttribute('aria-expanded') === 'true';
        for (const button of buttons) {
            const active = selected.has(button.dataset.tag!);
            button.setAttribute('aria-pressed', String(active));
            button.hidden = button.hasAttribute('data-extra') && !expanded && !active;
        }
        if (clear) clear.hidden = !selected.size;
    };

    const render = () => {
        updateButtons();
        const matches = entries.filter(({ el, tags }) => {
            el.hidden = selected.size > 0 && !tags.some((tag) => selected.has(tag));
            return !el.hidden;
        });
        if (count) count.textContent = String(matches.length);
        matches.sort((a, b) => {
            switch (sort?.value) {
                case 'oldest': return a.date - b.date;
                case 'az': return collator.compare(a.title, b.title);
                case 'za': return collator.compare(b.title, a.title);
                default: return b.date - a.date;
            }
        });

        const first = matches[0]?.el;
        for (const { el } of entries) {
            const featured = el === first;
            if (el.classList.contains('featured') === featured) continue;
            el.classList.toggle('featured', featured);
            el.querySelector('.post')?.classList.toggle('post--featured', featured);
            const image = el.querySelector('img');
            if (image) image.sizes = featured ? '(min-width: 900px) 55vw, 100vw' : '(min-width: 900px) 33vw, 100vw';
        }
        matches.forEach(({ el }, i) => {
            if (grid.children[i] !== el) grid.insertBefore(el, grid.children[i]);
        });
    };

    const apply = () => {
        render();
        const next = new URL(location.href);
        next.searchParams.delete('tag');
        for (const tag of selected) next.searchParams.append('tag', tag);
        updateSort(next);
        history.replaceState(history.state, '', next);
    };

    for (const button of buttons) {
        button.addEventListener('click', () => {
            const tag = button.dataset.tag!;
            if (selected.has(tag)) selected.delete(tag);
            else selected.add(tag);
            apply();
            if (button.hidden) more?.focus({ preventScroll: true });
        });
    }
    more?.addEventListener('click', () => {
        more.setAttribute('aria-expanded', String(more.getAttribute('aria-expanded') !== 'true'));
        updateButtons();
    });
    clear?.addEventListener('click', () => {
        selected.clear();
        apply();
        buttons[0]?.focus({ preventScroll: true });
    });
    sort?.addEventListener('change', () => {
        apply();
        updateLinks();
    });
    if (order !== 'newest') updateLinks();
    render();
}
