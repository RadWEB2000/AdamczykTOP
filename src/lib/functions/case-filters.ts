import type { AlpineComponent } from 'alpinejs';

/**
 * Filtry listy case studies.
 *
 * - w grupie można zaznaczyć kilka opcji (LUB), grupy łączą się ze sobą (I),
 * - liczniki opcji są „fasetowe”: ile projektów zostanie po dodaniu opcji do pozostałych filtrów,
 * - filtry i wyszukiwanie w adresie, np. ?country=pl&q=warszawa.
 */

type Values = Record<string, string[]>;

interface Options {
    groups: string[];
    items: Values[];
    slugs: string[];
    texts: string[];
}

interface CaseFiltersState {
    active: Values;
    query: string;
    panelOpen: boolean;
    listView: boolean;
    candidates: number[];
    unpaired: number;
    readonly selectedCount: number;
    limit: number;
    matched: number[];
    loadMore(): void;
    revealLinked(): void;
    readonly visible: number;
    readonly dirty: boolean;
    init(): void;
    isOn(group: string, value: string): boolean;
    facet(group: string, value: string): number;
    show(index: number): boolean;
    toggle(group: string, value: string): void;
    search(value: string): void;
    update(active: Values, query: string, sync?: boolean): void;
    reset(): void;
}

const PAGE_SIZE = 12;

const normalize = (text: string) => text.toLowerCase().normalize('NFD')
    .replace(/\p{M}/gu, '').replace(/ł/g, 'l').replace(/[-–]/g, '');

export default function caseFilters({ groups, items, slugs, texts }: Options): AlpineComponent<CaseFiltersState> {
    const index = texts.map(normalize);
    const empty = (): Values => Object.fromEntries(groups.map((g) => [g, []]));

    /** Czy projekt pasuje do filtrów (z pominięciem grupy `skip`). */
    const matches = (item: Values, active: Values, skip?: string) =>
        groups.every((g) => g === skip || !active[g].length || active[g].some((v) => item[g].includes(v)));

    return {
        active: empty(),
        query: '',
        panelOpen: false,
        listView: false,
        candidates: [],
        unpaired: -1,
        limit: PAGE_SIZE,
        matched: [],

        get visible() {
            return this.matched.length;
        },

        get selectedCount() {
            return groups.reduce((count, g) => count + this.active[g].length, 0);
        },

        get dirty() {
            return this.selectedCount > 0 || this.query.length > 0;
        },

        init() {
            const params = new URLSearchParams(location.search);
            groups.forEach((g) => {
                const values = params.get(g)?.split(',') ?? [];
                this.active[g] = [...new Set(values)].filter((value) => items.some((item) => item[g].includes(value)));
            });
            this.update(this.active, params.get('q') ?? '', false);
            this.revealLinked();
        },

        revealLinked() {
            const slug = location.hash.slice(1);
            const position = this.matched.indexOf(slugs.indexOf(slug));
            if (position < 0) return;
            this.limit = Math.max(this.limit, Math.ceil((position + 1) / PAGE_SIZE) * PAGE_SIZE);
            this.$nextTick(() => document.getElementById(slug)?.scrollIntoView({ block: 'center' }));
        },

        loadMore() {
            this.limit += PAGE_SIZE;
        },

        isOn(group, value) {
            return this.active[group].includes(value);
        },

        facet(group, value) {
            return this.candidates.filter((i) => items[i][group].includes(value) && matches(items[i], this.active, group)).length;
        },

        show(index) {
            const position = this.matched.indexOf(index);
            return position >= 0 && position < this.limit;
        },

        toggle(group, value) {
            const list = this.active[group];
            const next = list.includes(value) ? list.filter((v) => v !== value) : [...list, value];
            this.update({ ...this.active, [group]: next }, this.query);
        },

        search(value) {
            this.update(this.active, value);
        },

        reset() {
            this.update(empty(), '');
        },

        update(active, query, sync = true) {
            this.active = active;
            this.query = query;
            const words = normalize(query).trim().split(/\s+/);
            this.candidates = index.flatMap((text, i) => words.every((word) => text.includes(word)) ? [i] : []);
            this.matched = this.candidates.filter((i) => matches(items[i], active));
            this.limit = PAGE_SIZE;

            // Ostatnia analiza bez pary zajmuje cały rząd nad krótkimi kartami.
            const articles = this.matched.filter((i) => items[i].analysis.length);
            this.unpaired = articles.length % 2 ? articles[articles.length - 1] : -1;
            if (!sync) return;

            const url = new URL(location.href);
            for (const g of groups) {
                if (active[g].length) url.searchParams.set(g, active[g].join(','));
                else url.searchParams.delete(g);
            }
            if (query.trim()) url.searchParams.set('q', query.trim());
            else url.searchParams.delete('q');
            history.replaceState(history.state, '', url.pathname + url.search.replaceAll('%2C', ','));

            // Po zmianie w przyklejonym panelu wróć do początku wyników.
            const results = this.$refs.results;
            if (!this.panelOpen && results.getBoundingClientRect().top < 0) {
                results.scrollIntoView({ block: 'start', behavior: 'instant' });
            }
        },
    };
}
