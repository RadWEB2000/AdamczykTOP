/**
 * Układ menu i stopki z data/menus.json (edytowany w panelu Nexus jak menu w WordPressie).
 * Plik mówi tylko, które strony pokazać i w jakiej kolejności. Katalogiem stron – nazwy, opisy, flagi –
 * zostaje @static/navigation, więc usunięcie linku z menu nie usuwa strony ani okruszków.
 */
import menus from '@data/menus.json';
import type { Locale } from '@configs/i18n';
import {
  columnLinks,
  navigation,
  platformsFor,
  type NavColumn,
  type NavDisplay,
  type NavGroup,
  type NavItem,
  type NavLink,
} from '@static/navigation';

export interface MenuNode {
  href?: string;
  /** Brak = nazwa strony z katalogu. */
  label?: string;
  display?: NavDisplay;
  /** Wyróżniony link „Wszystkie …” na końcu listy. */
  more?: boolean;
  children?: MenuNode[];
}

const layouts = menus as Record<'menu' | 'footer', Record<Locale, MenuNode[]>>;

type Page = NavLink & { span?: NavColumn['span'] };

const catalog = (locale: Locale) => {
  const pages = new Map<string, Page>();
  const add = (page: Page) => {
    if (!pages.has(page.href)) pages.set(page.href, page);
  };
  const { items } = navigation[locale];
  items.forEach(({ label, href }) => add({ label, href }));
  items.forEach((item) => {
    if (item.type === 'dropdown') item.links.forEach(add);
    if (item.type === 'mega')
      item.columns.forEach((col) => {
        if (col.href) add({ label: col.title, href: col.href, description: col.description, span: col.span });
        columnLinks(col).forEach(add);
      });
  });
  const technologies = items.flatMap((i) => (i.type === 'mega' && i.variant === 'expertise' ? [i.columns[2]?.href] : []))[0];
  platformsFor(locale).forEach(({ slug, label }) => add({ label, href: `${technologies}/${slug}` }));
  return pages;
};

const reader = (locale: Locale) => {
  const pages = catalog(locale);
  const page = (node: MenuNode) => pages.get(node.href ?? '');
  const label = (node: MenuNode) => node.label ?? page(node)?.label ?? node.href ?? '';
  const link = (node: MenuNode): NavLink => ({
    label: label(node),
    href: node.href ?? '',
    description: page(node)?.description,
    flag: page(node)?.flag,
  });
  return { page, label, link };
};

/** Pozycje menu głównego: bez podpozycji – link, z listą – dropdown, z kolumnami – mega menu. */
export const menuItems = (locale: Locale): NavItem[] => {
  const { page, label, link } = reader(locale);
  const used = new Set<string>();

  const group = (node: Partial<MenuNode>, title: string): NavGroup => {
    const links = node.children ?? [];
    const more = links.find((l) => l.more);
    return {
      title,
      href: node.href,
      display: node.display ?? 'list',
      links: links.filter((l) => l !== more).map(link),
      more: more && link(more),
    };
  };

  const column = (node: MenuNode, variant: 'services' | 'expertise'): NavColumn => {
    const base = { title: label(node), href: node.href, description: page(node)?.description, span: page(node)?.span };
    const children = node.children ?? [];
    if (variant === 'services') return { ...base, links: children.map(link) };
    // Linki leżące obok siebie tworzą jedną listę, a pozycja z własnymi linkami – podgrupę.
    const groups: NavGroup[] = [];
    let loose: MenuNode[] = [];
    const flush = () => {
      if (loose.length) groups.push(group({ display: node.display, children: loose }, ''));
      loose = [];
    };
    children.forEach((child) => {
      if (!child.children?.length) return loose.push(child);
      flush();
      groups.push(group(child, label(child)));
    });
    flush();
    return { ...base, links: [], groups };
  };

  return layouts.menu[locale].map((node, i): NavItem => {
    const known = navigation[locale].items.find((item) => item.href === node.href && !used.has(item.id));
    const id = known?.id ?? `item-${i}`;
    used.add(id);
    const base = { id, label: label(node), href: node.href ?? '' };
    const children = node.children ?? [];
    if (!children.length) return { ...base, type: 'link' };

    const mega = known?.type === 'mega' ? known : undefined;
    if (!mega && !children.some((c) => c.children?.length))
      return { ...base, type: 'dropdown', links: children.map(link) };

    const nested = children.some((c) => c.children?.some((g) => g.children?.length));
    const variant = nested ? 'expertise' : (mega?.variant ?? 'services');
    return { ...base, type: 'mega', variant, aside: mega?.aside, columns: children.map((c) => column(c, variant)) };
  });
};

export interface FooterColumnData {
  title: string;
  href?: string;
  links: NavLink[];
}

/** Kolumny linków w stopce. */
export const footerColumns = (locale: Locale): FooterColumnData[] => {
  const { label, link } = reader(locale);
  return layouts.footer[locale].map((node) => ({
    title: label(node),
    href: node.href,
    links: (node.children ?? []).map(link),
  }));
};
