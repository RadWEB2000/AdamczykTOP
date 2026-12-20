import type { CollectionEntry } from 'astro:content';
import type { Locale } from '@configs/i18n';
import { navigation } from '@static/navigation';
import { blogPage, BLOG_CATEGORIES, type BlogCategory } from '@static/pages/blog';
import { normalizePath } from '@funcs/nav-context';

/* Pomocnicze dane wpisów bloga: adres, kategoria, czas czytania, daty. */

export interface PostCardData {
    title: string;
    description: string;
    href: string;
    date: Date;
    dateLabel: string;
    category: BlogCategory;
    categoryLabel: string;
    categoryHref: string;
    blogHref: string;
    tagsLabel: string;
    tags: string[];
    readingTime: string;
    cover?: ImageMetadata;
}

const blogItem = (locale: Locale) => {
    const item = navigation[locale].items.find((i) => i.id === 'blog');
    if (!item || item.type !== 'dropdown') throw new Error(`Brak pozycji "blog" w menu (${locale})`);
    return item;
};

/** Adres listy bloga i kategorie (nazwa + adres) w danym języku. */
export const blogNav = (locale: Locale) => {
    const item = blogItem(locale);
    return {
        href: item.href,
        label: item.label,
        categories: BLOG_CATEGORIES.map((id, i) => ({ id, label: item.links[i]?.label ?? id, href: item.links[i]?.href ?? item.href })),
    };
};

/** Minuty czytania (~200 słów / min, min. 1). */
export const readingMinutes = (body = '') => Math.max(1, Math.round(body.trim().split(/\s+/).length / 200));

export const formatDate = (locale: Locale, date: Date) =>
    new Intl.DateTimeFormat(blogPage[locale].numberLocale, { day: 'numeric', month: 'long', year: 'numeric' }).format(date);

export const postHref = (locale: Locale, entry: CollectionEntry<'blog'>) =>
    `${normalizePath(blogItem(locale).href)}/${entry.id.slice(locale.length + 1)}`;

// Wpisy wczytane przed dodaniem pola do kolekcji mogą jeszcze nie mieć tagów.
const postTags = (entry: CollectionEntry<'blog'>): string[] =>
    Array.isArray(entry.data.tags) ? entry.data.tags : [];

export const postCard = (locale: Locale, entry: CollectionEntry<'blog'>): PostCardData => {
    const nav = blogNav(locale);
    const category = nav.categories.find((c) => c.id === entry.data.category)!;
    return {
        title: entry.data.title,
        description: entry.data.description,
        href: postHref(locale, entry),
        date: entry.data.date,
        dateLabel: formatDate(locale, entry.data.date),
        category: entry.data.category,
        categoryLabel: category.label,
        categoryHref: category.href,
        blogHref: nav.href,
        tagsLabel: blogPage[locale].tags,
        tags: postTags(entry),
        readingTime: blogPage[locale].readingTime.replace('{n}', String(readingMinutes(entry.body))),
        cover: entry.data.cover,
    };
};

/** Czego szukamy we wpisach: usługi (klucze działań) i specjalizacje (klucze stron). */
export interface PostRelation {
    tags?: string[];
    services?: string[];
    topics?: string[];
    /** Pominąć wpis (np. bieżący). */
    exclude?: string;
}

/**
 * Wspólny tag ma wagę 3, specjalizacja 2, usługa 1;
 * przy remisie wygrywa nowszy wpis. Wpisy bez dopasowania są pomijane.
 */
export const relatedPosts = (posts: CollectionEntry<'blog'>[], { tags = [], services = [], topics = [], exclude }: PostRelation, limit = 3) =>
    posts
        .filter((e) => e.id !== exclude)
        .map((e) => ({
            e,
            score:
                postTags(e).filter((t) => tags.includes(t)).length * 3 +
                e.data.topics.filter((t) => topics.includes(t)).length * 2 + e.data.services.filter((s) => services.includes(s)).length,
        }))
        .filter((x) => x.score > 0)
        .sort((a, b) => b.score - a.score || b.e.data.date.valueOf() - a.e.data.date.valueOf())
        .slice(0, limit)
        .map((x) => x.e);
