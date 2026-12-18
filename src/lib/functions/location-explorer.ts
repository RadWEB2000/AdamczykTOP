import type { AlpineComponent } from 'alpinejs';

/*
 * Mapa + lista miast (komponent Alpine `locationExplorer`).
 * Lista jest w HTML (linki dla robotów i bez JS); Alpine tylko ukrywa / sortuje pozycje (x-show + CSS order)
 * i podświetla miasto na mapie przy najechaniu.
 */

export interface ExplorerCity {
    id: string;
    label: string;
    region: string;
    unit: string;
}

interface State {
    region: string;
    unit: string;
    query: string;
    sort: 'default' | 'alpha';
    active: string;
    expanded: boolean;
    limit: number;
    readonly units: string[];
    readonly visible: ExplorerCity[];
    shown(id: string): boolean;
    onMap(id: string): boolean;
    order(id: string): number;
    pickRegion(name: string): void;
    reset(): void;
}

const norm = (s: string) =>
    s
        .toLowerCase()
        .normalize('NFD')
        .replace(/[̀-ͯ]/g, '')
        .replace(/ł/g, 'l');

export default function locationExplorer({ cities, locale }: { cities: ExplorerCity[]; locale: string }): AlpineComponent<State> {
    const collator = new Intl.Collator(locale);

    return {
        region: '',
        unit: '',
        query: '',
        sort: 'default',
        active: '',
        expanded: false,
        limit: 24,

        /** Jednostki 2. rzędu dostępne w wybranym regionie. */
        get units() {
            const pool = this.region ? cities.filter((c) => c.region === this.region) : cities;
            return [...new Set(pool.map((c) => c.unit).filter(Boolean))].sort(collator.compare);
        },

        get visible() {
            const q = norm(this.query.trim());
            const list = cities.filter(
                (c) => (!this.region || c.region === this.region) && (!this.unit || c.unit === this.unit) && (!q || norm(c.label).includes(q)),
            );
            return this.sort === 'alpha' ? [...list].sort((a, b) => collator.compare(a.label, b.label)) : list;
        },

        /** Widoczne na liście: pasuje do filtrów i mieści się w limicie (chyba że rozwinięto). */
        shown(id) {
            const i = this.order(id);
            return i !== -1 && (this.expanded || i < this.limit);
        },

        /** Na mapie: pasuje do filtrów (bez limitu listy). */
        onMap(id) {
            return this.order(id) !== -1;
        },

        order(id) {
            return this.visible.findIndex((c) => c.id === id);
        },

        pickRegion(name) {
            this.region = this.region === name ? '' : name;
            this.unit = '';
        },

        reset() {
            this.region = '';
            this.unit = '';
            this.query = '';
        },

        init() {
            // zmiana regionu kasuje jednostkę spoza regionu
            this.$watch('region', () => {
                if (this.unit && !this.units.includes(this.unit)) this.unit = '';
            });
        },
    };
}
