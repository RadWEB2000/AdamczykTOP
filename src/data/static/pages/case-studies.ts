import type { Locale } from '@configs/i18n';
import type { FilterGroupId } from '@static/case-studies';

/* Treści strony /case-studies (PL / EN / ES). Same projekty: @static/case-studies. */

export interface CaseStudiesContent {
    meta: { title: string; description: string };
    eyebrow: string;
    title: string;
    lede: string;
    loadMore: string;
    permalink: string;
    filters: {
        label: string;
        /** Nazwy grup – klucze jak FILTER_GROUPS w @static/case-studies. */
        groups: Record<FilterGroupId, string>;
        active: string;
        remove: string;
        clear: string;
        empty: string;
        reset: string;
    };
    /** Podstrona projektu. Nazwy faktów (typ klienta, branża…) – z `filters.groups`. */
    detail: {
        metaTitle: string;
        metaDescription: string;
        results: string;
        story: string;
        next: string;
        all: string;
        services: string;
        servicesLede: string;
        posts: string;
        more: string;
        prev: string;
        nextSlide: string;
    };
}

const pl: CaseStudiesContent = {
    meta: {
        title: 'Case studies SEO — Adamczyk.TOP',
        description: 'Projekty SEO z różnych branż. Przeglądaj poszczególne realizacje i sprawdź, jak podchodzę do analizy wybranych stron.',
    },
    eyebrow: 'Case studies',
    title: 'Case studies',
    lede: 'Każda karta przedstawia osobną współpracę. Wybierz branżę, żeby znaleźć interesujące Cię projekty. Przy wybranych realizacjach opisuję też, jak podchodzę do analizy SEO.',
    loadMore: 'Pokaż więcej projektów',
    permalink: 'Link do projektu',
    filters: {
        label: 'Filtruj projekty',
        groups: {
            client: 'Typ klienta',
            industry: 'Branża',
            lang: 'Język strony',
            country: 'Kraj działania',
            action: 'Tematy SEO',
        },
        active: 'Aktywne filtry',
        remove: 'Usuń filtr',
        clear: 'Wyczyść',
        empty: 'Brak projektów dla wybranych filtrów.',
        reset: 'Wyczyść filtry',
    },
    detail: {
        metaTitle: '{name} · {focus} — SEO | Adamczyk.TOP',
        metaDescription: '{focus} · {activity}. {name} — od czego zaczynam analizę SEO i na co zwracam uwagę.',
        results: 'Wyniki',
        story: 'Jak analizuję takie strony',
        next: 'Następny projekt',
        all: 'Wszystkie case studies',
        services: 'Powiązane usługi',
        servicesLede: 'Zobacz, jak pracuję nad poszczególnymi elementami SEO.',
        posts: 'Wpisy powiązane z projektem',
        more: 'Inne projekty',
        prev: 'Poprzedni',
        nextSlide: 'Następny',
    },
};

const en: CaseStudiesContent = {
    meta: {
        title: 'SEO case studies — Adamczyk.TOP',
        description: 'Browse individual SEO projects across industries and see how I approach selected website analyses.',
    },
    eyebrow: 'Case studies',
    title: 'Case studies',
    lede: 'Each card represents a separate engagement. Filter the projects by industry. Selected cards also show how I approach SEO analysis.',
    loadMore: 'Show more projects',
    permalink: 'Project link',
    filters: {
        label: 'Filter projects',
        groups: {
            client: 'Client type',
            industry: 'Industry',
            lang: 'Site language',
            country: 'Country',
            action: 'SEO topics',
        },
        active: 'Active filters',
        remove: 'Remove filter',
        clear: 'Clear',
        empty: 'No projects match the selected filters.',
        reset: 'Clear filters',
    },
    detail: {
        metaTitle: '{name} · {focus} — SEO | Adamczyk.TOP',
        metaDescription: '{focus} · {activity}. {name} — where I start an SEO review and what I look for.',
        results: 'Results',
        story: 'How I analyse sites like this',
        next: 'Next project',
        all: 'All case studies',
        services: 'Related services',
        servicesLede: 'Explore how I approach each area of SEO.',
        posts: 'Posts related to this project',
        more: 'More projects',
        prev: 'Previous',
        nextSlide: 'Next',
    },
};

const es: CaseStudiesContent = {
    meta: {
        title: 'Casos de éxito SEO — Adamczyk.TOP',
        description: 'Explora proyectos SEO de distintos sectores y descubre cómo planteo el análisis de algunos de ellos.',
    },
    eyebrow: 'Casos de éxito',
    title: 'Casos de éxito',
    lede: 'Cada ficha representa una colaboración distinta. Puedes filtrar los proyectos por sector. En algunos casos, explico también cómo planteo el análisis SEO.',
    loadMore: 'Mostrar más proyectos',
    permalink: 'Enlace al proyecto',
    filters: {
        label: 'Filtrar proyectos',
        groups: {
            client: 'Tipo de cliente',
            industry: 'Sector',
            lang: 'Idioma de la web',
            country: 'País',
            action: 'Temas de SEO',
        },
        active: 'Filtros activos',
        remove: 'Quitar filtro',
        clear: 'Limpiar',
        empty: 'Ningún proyecto coincide con los filtros elegidos.',
        reset: 'Quitar filtros',
    },
    detail: {
        metaTitle: '{name} · {focus} — SEO | Adamczyk.TOP',
        metaDescription: '{focus} · {activity}. {name} — cómo inicio el análisis SEO y qué aspectos reviso.',
        results: 'Resultados',
        story: 'Cómo analizo este tipo de sitios',
        next: 'Siguiente proyecto',
        all: 'Todos los casos',
        services: 'Servicios relacionados',
        servicesLede: 'Así trabajo cada aspecto del SEO.',
        posts: 'Entradas relacionadas con el proyecto',
        more: 'Más proyectos',
        prev: 'Anterior',
        nextSlide: 'Siguiente',
    },
};

export const caseStudiesPage: Record<Locale, CaseStudiesContent> = { pl, en, es };
