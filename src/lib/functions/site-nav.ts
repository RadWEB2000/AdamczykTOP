import type { AlpineComponent } from 'alpinejs';

const DESKTOP_QUERY = '(min-width: 1280px)';
const HOVER_QUERY = '(hover: hover) and (pointer: fine)';
const HIDE_AFTER = 160;
const SCROLL_DELTA = 6;
const CLOSE_DELAY = 180;

interface SiteNavState {
    /** id otwartego panelu (mega menu, dropdown, język) */
    open: string | null;
    mobileOpen: boolean;
    mobileSection: string | null;
    hidden: boolean;
    scrolled: boolean;
    lastY: number;
    closeTimer: number | undefined;
    indicator: { x: number; y: number; w: number; h: number; visible: boolean };
    init(): void;
    canHover(): boolean;
    toggle(id: string): void;
    hoverOpen(id: string, el: HTMLElement): void;
    scheduleClose(): void;
    cancelClose(): void;
    close(returnFocus?: boolean): void;
    focusOut(event: FocusEvent, root: HTMLElement, id: string): void;
    moveIndicator(el: HTMLElement | undefined): void;
    resetIndicator(): void;
    indicatorStyle(): string;
    toggleMobile(force?: boolean): void;
    toggleSection(id: string): void;
    lockScroll(locked: boolean): void;
}

/**
 * Stan nawigacji: mega menu (hover + klik + klawiatura), menu mobilne,
 * chowanie paska przy przewijaniu w dół i przesuwany wskaźnik hovera.
 */
export default function siteNav(): AlpineComponent<SiteNavState> {
    return {
        open: null,
        mobileOpen: false,
        mobileSection: null,
        hidden: false,
        scrolled: false,
        lastY: 0,
        closeTimer: undefined,
        indicator: { x: 0, y: 0, w: 0, h: 0, visible: false },

        init() {
            let ticking = false;
            this.lastY = window.scrollY;
            this.scrolled = this.lastY > 24;

            const onScroll = () => {
                if (ticking) return;
                ticking = true;
                requestAnimationFrame(() => {
                    const y = window.scrollY;
                    const delta = y - this.lastY;
                    this.scrolled = y > 24;

                    if (this.open || this.mobileOpen || y < HIDE_AFTER) this.hidden = false;
                    else if (delta > SCROLL_DELTA) this.hidden = true;
                    else if (delta < -SCROLL_DELTA) this.hidden = false;

                    this.lastY = y;
                    ticking = false;
                });
            };

            window.addEventListener('scroll', onScroll, { passive: true });

            // Po przejściu na desktop menu mobilne nie ma sensu.
            window.matchMedia(DESKTOP_QUERY).addEventListener('change', (e) => {
                if (e.matches) this.toggleMobile(false);
                this.close();
            });

            this.$watch('open', () => this.resetIndicator());
        },

        canHover() {
            return window.matchMedia(DESKTOP_QUERY).matches && window.matchMedia(HOVER_QUERY).matches;
        },

        toggle(id) {
            this.cancelClose();
            this.open = this.open === id ? null : id;
        },

        hoverOpen(id, el) {
            this.moveIndicator(el);
            if (!this.canHover()) return;
            this.cancelClose();
            // Gdy jakiś panel jest już otwarty, przełączamy natychmiast;
            // w przeciwnym razie otwieramy dopiero, gdy kursor się zatrzyma.
            if (this.open && this.open !== 'lang') {
                this.open = id;
                return;
            }
            this.closeTimer = window.setTimeout(() => (this.open = id), 90);
        },

        scheduleClose() {
            if (!this.canHover()) return;
            this.cancelClose();
            this.closeTimer = window.setTimeout(() => (this.open = null), CLOSE_DELAY);
        },

        cancelClose() {
            window.clearTimeout(this.closeTimer);
        },

        close(returnFocus = false) {
            const current = this.open;
            this.cancelClose();
            this.open = null;
            if (returnFocus && current) this.$refs[`trigger-${current}`]?.focus();
        },

        focusOut(event, root, id) {
            const next = event.relatedTarget as Node | null;
            if (this.open === id && (!next || !root.contains(next))) this.open = null;
        },

        moveIndicator(el) {
            // Wskaźnik jest pozycjonowany względem paska (.bar), tak jak panele mega menu.
            const bar = this.$refs.bar;
            if (!el || !bar) return;
            const a = el.getBoundingClientRect();
            const b = bar.getBoundingClientRect();
            this.indicator = {
                x: a.left - b.left - bar.clientLeft,
                y: a.top - b.top - bar.clientTop,
                w: a.width,
                h: a.height,
                visible: true,
            };
        },

        resetIndicator() {
            // wskaźnik obejmuje całą pozycję (link + strzałka), nie sam przycisk
            const active = this.open ? this.$refs[`item-${this.open}`] : undefined;
            if (active && this.$refs.track?.contains(active)) this.moveIndicator(active);
            else this.indicator = { ...this.indicator, visible: false };
        },

        indicatorStyle() {
            const { x, y, w, h, visible } = this.indicator;
            return `--x:${x}px;--y:${y}px;--w:${w}px;--h:${h}px;opacity:${visible ? 1 : 0}`;
        },

        toggleMobile(force) {
            this.mobileOpen = force ?? !this.mobileOpen;
            this.lockScroll(this.mobileOpen);
            if (this.mobileOpen) this.hidden = false;
        },

        toggleSection(id) {
            this.mobileSection = this.mobileSection === id ? null : id;
        },

        lockScroll(locked) {
            document.documentElement.classList.toggle('is-nav-locked', locked);
            // Sygnał dla Lenisa (lenis.stop() / lenis.start()), gdy zostanie podpięty.
            window.dispatchEvent(new CustomEvent('nav:lock', { detail: locked }));
        },
    };
}
