import type { Locale } from '@configs/i18n';

/* Teksty bloga (PL / EN / ES). Kategorie i ich adresy – z menu „Blog” w navigation.ts. */

export type BlogCategory = 'knowledge' | 'news' | 'updates';
/** Kolejność kategorii = kolejność linków w menu „Blog”. */
export const BLOG_CATEGORIES: BlogCategory[] = ['knowledge', 'news', 'updates'];

export interface BlogContent {
    eyebrow: string;
    title: string;
    lede: string;
    metaTitle: string;
    metaDescription: string;
    /** Tytuł strony kategorii: {name} = nazwa kategorii. */
    categoryMetaTitle: string;
    all: string;
    tags: string;
    moreTags: string;
    fewerTags: string;
    clear: string;
    results: string;
    sort: string;
    newest: string;
    oldest: string;
    empty: string;
    readingTime: string;
    published: string;
    updated: string;
    toc: string;
    authorBio: string;
    related: string;
    back: string;
    numberLocale: string;
}

const pl: BlogContent = {
    eyebrow: 'Blog',
    title: 'Blog',
    lede: 'Poradniki SEO, zmiany w Google i AI oraz to, co dzieje się u mnie — bez lania wody.',
    metaTitle: 'Blog SEO — poradniki, newsy, aktualności | Adamczyk.TOP',
    metaDescription: 'Poradniki SEO krok po kroku, zmiany w Google i AI oraz aktualności z projektów.',
    categoryMetaTitle: '{name} — blog SEO | Adamczyk.TOP',
    all: 'Wszystkie',
    tags: 'Tagi',
    moreTags: 'Więcej tagów',
    fewerTags: 'Mniej tagów',
    clear: 'Wyczyść tagi',
    results: 'Liczba wpisów',
    sort: 'Sortuj',
    newest: 'Od najnowszych',
    oldest: 'Od najstarszych',
    empty: 'W tej kategorii nie ma jeszcze wpisów.',
    readingTime: '{n} min czytania',
    published: 'Opublikowano',
    updated: 'Zaktualizowano',
    toc: 'Spis treści',
    authorBio: 'Łączę SEO z programowaniem. Dla firm z Polski, Hiszpanii i USA analizuję ruch z wyszukiwarek, planuję treści i sam wdrażam poprawki w kodzie.',
    related: 'Czytaj dalej',
    back: 'Wszystkie wpisy',
    numberLocale: 'pl-PL',
};

const en: BlogContent = {
    eyebrow: 'Blog',
    title: 'Blog',
    lede: 'SEO guides, Google and AI updates, and what I am working on — no fluff.',
    metaTitle: 'SEO blog — guides, news, updates | Adamczyk.TOP',
    metaDescription: 'Step-by-step SEO guides, Google and AI news, and project updates.',
    categoryMetaTitle: '{name} — SEO blog | Adamczyk.TOP',
    all: 'All',
    tags: 'Tags',
    moreTags: 'More tags',
    fewerTags: 'Fewer tags',
    clear: 'Clear tags',
    results: 'Posts',
    sort: 'Sort by',
    newest: 'Newest first',
    oldest: 'Oldest first',
    empty: 'No posts in this category yet.',
    readingTime: '{n} min read',
    published: 'Published',
    updated: 'Updated',
    toc: 'Contents',
    authorBio: 'I combine SEO and web development. I analyse search traffic, plan content and implement technical fixes for businesses in the US, Spain and Poland.',
    related: 'Keep reading',
    back: 'All posts',
    numberLocale: 'en-US',
};

const es: BlogContent = {
    eyebrow: 'Blog',
    title: 'Blog',
    lede: 'Guías SEO, novedades de Google e IA y en qué estoy trabajando, sin relleno.',
    metaTitle: 'Blog SEO — guías, noticias, actualidad | Adamczyk.TOP',
    metaDescription: 'Guías SEO paso a paso, novedades de Google e IA y actualidad de proyectos.',
    categoryMetaTitle: '{name} — blog SEO | Adamczyk.TOP',
    all: 'Todos',
    tags: 'Etiquetas',
    moreTags: 'Más etiquetas',
    fewerTags: 'Menos etiquetas',
    clear: 'Borrar etiquetas',
    results: 'Entradas',
    sort: 'Ordenar por',
    newest: 'Más recientes',
    oldest: 'Más antiguas',
    empty: 'Todavía no hay entradas en esta categoría.',
    readingTime: '{n} min de lectura',
    published: 'Publicado',
    updated: 'Actualizado',
    toc: 'Índice',
    authorBio: 'Combino SEO y programación. Analizo el tráfico orgánico, planifico contenidos e implemento mejoras en el código para empresas de España, Polonia y EE. UU.',
    related: 'Sigue leyendo',
    back: 'Todas las entradas',
    numberLocale: 'es-ES',
};

export const blogPage: Record<Locale, BlogContent> = { pl, en, es };
