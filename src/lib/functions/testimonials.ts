/**
 * Opinie. Dane edytuje Nexus (Treści → Opinie) w src/data/testimonials.json:
 *   list  – wszystkie opinie,
 *   pages – wybór dla strony: adres → identyfikatory w kolejności wyświetlania.
 * Strona bez wpisu w `pages` pokazuje wszystkie opinie, pusta lista ukrywa sekcję.
 */
import { getEntry } from 'astro:content';
import type { Locale } from '@configs/i18n';
import data from '@data/testimonials.json';

export interface Testimonial {
  id: string;
  relationship: 'client' | 'colleague';
  /** Streszczenie opinii bez danych autora – nie jest cytatem. */
  anonymous?: boolean;
  name: string;
  company: string;
  date?: string;
  /** Ścieżka względem src/data. */
  photo?: string;
  /** Pełna treść; akapity rozdziela nowy wiersz. */
  text: Record<Locale, string>;
  /** Fragment na karty; pusty oznacza pełną treść. */
  excerpt: Record<Locale, string>;
}

const list = data.list as Testimonial[];
const pages: Record<string, string[] | undefined> = data.pages;

export const anonymousReview: Record<Locale, { name: string; company: string }> = {
  pl: { name: 'Klient', company: 'Podsumowanie opinii' },
  en: { name: 'Client', company: 'Review summary' },
  es: { name: 'Cliente', company: 'Resumen de la opinión' },
};

export const relationshipLabels: Record<Locale, Record<Testimonial['relationship'], string>> = {
  pl: { client: 'Opinia klienta', colleague: 'Opinia z zespołu' },
  en: { client: 'Client review', colleague: 'Colleague review' },
  es: { client: 'Opinión de un cliente', colleague: 'Opinión del equipo' },
};

/** Opinie wybrane dla adresu; bez tłumaczenia na język strony są pomijane. */
export function testimonialsFor(path: string, locale: Locale) {
  const chosen = pages[path.replace(/\/+$/, '') || '/'];
  const items = chosen ? chosen.map((id) => list.find((item) => item.id === id)).filter((item) => !!item) : list;
  return items.filter((item) => item.text[locale]);
}

export const testimonialPhoto = async ({ id }: Testimonial) => (await getEntry('testimonials', id))?.data.photo;
