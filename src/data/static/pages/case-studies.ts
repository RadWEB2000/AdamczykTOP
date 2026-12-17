import type { Locale } from '@configs/i18n';
import type { FilterGroupId } from '@static/case-studies';

/* Treści strony /case-studies (PL / EN / ES). Same projekty: @static/case-studies. */

export interface CaseStudiesContent {
    meta: { title: string; description: string };
    eyebrow: string;
    title: string;
    lede: string;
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
        pending: string;
        live: string;
        next: string;
        all: string;
        since: string;
        nda: string;
        ndaYes: string;
        ndaNo: string;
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
        description: 'Projekty SEO, przy których pracowałem: usługi lokalne, rekrutacja, e-commerce. Filtruj po branży, typie klienta, kraju, języku strony i zrealizowanych działaniach.',
    },
    eyebrow: 'Case studies',
    title: 'Case studies',
    lede: 'Projekty, przy których pracowałem — od lokalnych usług w Warszawie po rekrutację w Polsce i Rumunii.',
    filters: {
        label: 'Filtruj projekty',
        groups: {
            client: 'Typ klienta',
            industry: 'Branża',
            lang: 'Język strony',
            country: 'Kraj działania',
            action: 'Działania',
        },
        active: 'Aktywne filtry',
        remove: 'Usuń filtr',
        clear: 'Wyczyść',
        empty: 'Brak projektów dla wybranych filtrów.',
        reset: 'Wyczyść filtry',
    },
    detail: {
        metaTitle: '{name} — case study SEO | Adamczyk.TOP',
        metaDescription: '{name}: {activity} ({place}). Zobacz, jak wyglądała współpraca SEO.',
        results: 'Wyniki',
        story: 'O projekcie',
        pending: 'Pełny opis projektu jest w przygotowaniu.',
        live: 'Odwiedź stronę',
        next: 'Następny projekt',
        all: 'Wszystkie case studies',
        since: 'Współpraca od',
        nda: 'NDA',
        ndaYes: 'Tak — szczegóły i liczby objęte poufnością',
        ndaNo: 'Nie — mogę pokazać szczegóły',
        services: 'Zrealizowane usługi',
        servicesLede: 'Usługi, które złożyły się na ten projekt — kliknij, żeby zobaczyć, jak wyglądają w praktyce.',
        posts: 'Wpisy powiązane z projektem',
        more: 'Inne projekty',
        prev: 'Poprzedni',
        nextSlide: 'Następny',
    },
};

const en: CaseStudiesContent = {
    meta: {
        title: 'SEO case studies — Adamczyk.TOP',
        description: 'SEO projects I have worked on: local services, recruitment, e-commerce. Filter by industry, client type, country, site language and work done.',
    },
    eyebrow: 'Case studies',
    title: 'Case studies',
    lede: 'Projects I have worked on — from local services in Warsaw to recruitment across Poland and Romania.',
    filters: {
        label: 'Filter projects',
        groups: {
            client: 'Client type',
            industry: 'Industry',
            lang: 'Site language',
            country: 'Country',
            action: 'Work done',
        },
        active: 'Active filters',
        remove: 'Remove filter',
        clear: 'Clear',
        empty: 'No projects match the selected filters.',
        reset: 'Clear filters',
    },
    detail: {
        metaTitle: '{name} — SEO case study | Adamczyk.TOP',
        metaDescription: '{name}: {activity} ({place}). See what the SEO work looked like.',
        results: 'Results',
        story: 'About the project',
        pending: 'The full project write-up is coming soon.',
        live: 'Visit website',
        next: 'Next project',
        all: 'All case studies',
        since: 'Working together since',
        nda: 'NDA',
        ndaYes: 'Yes — details and figures are confidential',
        ndaNo: 'No — details can be shared',
        services: 'Services delivered',
        servicesLede: 'The services that made up this project — click through to see how each works in practice.',
        posts: 'Posts related to this project',
        more: 'More projects',
        prev: 'Previous',
        nextSlide: 'Next',
    },
};

const es: CaseStudiesContent = {
    meta: {
        title: 'Casos de éxito SEO — Adamczyk.TOP',
        description: 'Proyectos SEO en los que he trabajado: servicios locales, selección de personal, e-commerce. Filtra por sector, tipo de cliente, país, idioma de la web y acciones realizadas.',
    },
    eyebrow: 'Casos de éxito',
    title: 'Casos de éxito',
    lede: 'Proyectos en los que he trabajado: desde servicios locales en Varsovia hasta selección de personal en Polonia y Rumanía.',
    filters: {
        label: 'Filtrar proyectos',
        groups: {
            client: 'Tipo de cliente',
            industry: 'Sector',
            lang: 'Idioma de la web',
            country: 'País',
            action: 'Acciones',
        },
        active: 'Filtros activos',
        remove: 'Quitar filtro',
        clear: 'Limpiar',
        empty: 'Ningún proyecto coincide con los filtros elegidos.',
        reset: 'Quitar filtros',
    },
    detail: {
        metaTitle: '{name} — caso de éxito SEO | Adamczyk.TOP',
        metaDescription: '{name}: {activity} ({place}). Descubre cómo fue el trabajo SEO.',
        results: 'Resultados',
        story: 'Sobre el proyecto',
        pending: 'La descripción completa del proyecto está en preparación.',
        live: 'Visitar la web',
        next: 'Siguiente proyecto',
        all: 'Todos los casos',
        since: 'Colaboración desde',
        nda: 'NDA',
        ndaYes: 'Sí: detalles y cifras confidenciales',
        ndaNo: 'No: puedo mostrar los detalles',
        services: 'Servicios realizados',
        servicesLede: 'Los servicios que formaron este proyecto: entra en cada uno para ver cómo funciona en la práctica.',
        posts: 'Entradas relacionadas con el proyecto',
        more: 'Más proyectos',
        prev: 'Anterior',
        nextSlide: 'Siguiente',
    },
};

export const caseStudiesPage: Record<Locale, CaseStudiesContent> = { pl, en, es };
