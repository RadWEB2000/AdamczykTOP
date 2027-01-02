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
        search: string;
        results: string;
        analysis: string;
        more: string;
        less: string;
        show: string;
        grid: string;
        list: string;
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
        title: "Case studies, realizacje i projekty SEO | AdamczykTOP",
        description: 'Projekty SEO z różnych branż. Przeglądaj poszczególne realizacje i sprawdź, jak podchodzę do analizy wybranych stron.',
    },
    eyebrow: 'Case studies',
    title: 'Case studies',
    lede: 'Wyszukaj projekt lub wybierz branżę. Przy wybranych realizacjach pokazuję, jak podchodzę do analizy SEO.',
    loadMore: "Pokaż więcej case studies",
    permalink: 'Link do projektu',
    filters: {
        label: 'Filtry',
        search: 'Szukaj projektów',
        results: "Współprace i realizacje",
        analysis: 'Tylko z analizą SEO',
        more: 'Pokaż więcej',
        less: 'Pokaż mniej',
        show: 'Pokaż wyniki',
        grid: 'Widok siatki',
        list: 'Widok listy',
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
        empty: 'Nie znaleziono pasujących projektów.',
        reset: 'Wyczyść wszystko',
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
    lede: 'Search for a project or browse by industry. Selected projects show how I approach SEO analysis.',
    loadMore: 'Show more projects',
    permalink: 'Project link',
    filters: {
        label: 'Filters',
        search: 'Search projects',
        results: 'Projects',
        analysis: 'Only with SEO analysis',
        more: 'Show more',
        less: 'Show less',
        show: 'Show results',
        grid: 'Grid view',
        list: 'List view',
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
        empty: 'No matching projects found.',
        reset: 'Clear all',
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
    lede: 'Busca un proyecto o explora por sector. En algunos proyectos explico cómo planteo el análisis SEO.',
    loadMore: 'Mostrar más proyectos',
    permalink: 'Enlace al proyecto',
    filters: {
        label: 'Filtros',
        search: 'Buscar proyectos',
        results: 'Proyectos',
        analysis: 'Solo con análisis SEO',
        more: 'Mostrar más',
        less: 'Mostrar menos',
        show: 'Ver resultados',
        grid: 'Vista de cuadrícula',
        list: 'Vista de lista',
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
        empty: 'No se encontraron proyectos.',
        reset: 'Borrar todo',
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
