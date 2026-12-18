import type { AlpineComponent } from 'alpinejs';

/**
 * Filtry listy case studies.
 * Użycie: x-data="caseFilters({ groups: ['client', …], items: [{ client: ['local'], country: ['pl', 'ro'], … }, …] })"
 *
 * - w grupie można zaznaczyć kilka opcji (LUB), grupy łączą się ze sobą (I),
 * - liczniki opcji są „fasetowe”: ile projektów zostanie po dodaniu opcji do pozostałych filtrów,
 * - stan w adresie (?client=local&country=pl,ro) – link z filtrem można komuś wysłać,
 * - zmiana układu animowana przez View Transitions API (gdy przeglądarka wspiera i ruch nie jest ograniczony).
 */

type Values = Record<string, string[]>;

interface Options {
    groups: string[];
    items: Values[];
    slugs: string[];
}

interface CaseFiltersState {
    active: Values;
    open: string;
    limit: number;
    matched: number[];
    loadMore(): void;
    revealLinked(): void;
    readonly visible: number;
    readonly dirty: boolean;
    init(): void;
    isOn(group: string, value: string): boolean;
    selected(group: string): number;
    facet(group: string, value: string): number;
    show(index: number): boolean;
    toggle(group: string, value: string): void;
    clear(group: string): void;
    reset(): void;
    toggleOpen(group: string): void;
    close(): void;
}

const PAGE_SIZE = 12;

export default function caseFilters({ groups, items, slugs }: Options): AlpineComponent<CaseFiltersState> {
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    const empty = (): Values => Object.fromEntries(groups.map((g) => [g, []]));

    /** Czy projekt pasuje do filtrów (z pominięciem grupy `skip`). */
    const matches = (item: Values, active: Values, skip?: string) =>
        groups.every((g) => g === skip || !active[g].length || active[g].some((v) => item[g].includes(v)));

    const filtered = (active: Values) => items.flatMap((item, index) => matches(item, active) ? [index] : []);

    return {
        active: empty(),
        open: '',
        limit: PAGE_SIZE,
        matched: [],

        get visible() {
            return this.matched.length;
        },

        get dirty() {
            return groups.some((g) => this.active[g].length > 0);
        },

        init() {
            const params = new URLSearchParams(location.search);
            groups.forEach((g) => {
                const values = params.get(g)?.split(',') ?? [];
                this.active[g] = values.filter((value) => items.some((item) => item[g].includes(value)));
            });
            this.matched = filtered(this.active);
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

        selected(group) {
            return this.active[group].length;
        },

        facet(group, value) {
            return items.filter((item) => item[group].includes(value) && matches(item, this.active, group)).length;
        },

        show(index) {
            const position = this.matched.indexOf(index);
            return position >= 0 && position < this.limit;
        },

        toggle(group, value) {
            const list = this.active[group];
            this.update({ ...this.active, [group]: list.includes(value) ? list.filter((v) => v !== value) : [...list, value] });
        },

        clear(group) {
            this.update({ ...this.active, [group]: [] });
        },

        reset() {
            this.open = '';
            this.update(empty());
        },

        toggleOpen(group) {
            this.open = this.open === group ? '' : group;
        },

        close() {
            this.open = '';
        },

        /** Zmiana filtrów + adres + animacja przejścia. */
        update(next: Values) {
            const apply = () => {
                this.active = next;
                this.matched = filtered(next);
                this.limit = PAGE_SIZE;
                const url = new URL(location.href);
                groups.forEach((g) =>
                    next[g].length ? url.searchParams.set(g, next[g].join(',')) : url.searchParams.delete(g),
                );
                history.replaceState(history.state, '', url.pathname + url.search.replaceAll('%2C', ','));
                return this.$nextTick();
            };

            if (!document.startViewTransition || reduced.matches) {
                apply();
                return;
            }
            document.startViewTransition(apply);
        },
    } as AlpineComponent<CaseFiltersState>;
}
