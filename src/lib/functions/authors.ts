/**
 * Autorzy wpisów. Dane edytuje Nexus (System → Użytkownicy) w src/data/authors.json.
 * Pole `author` wpisu to identyfikator autora. Brak pola oznacza właściciela strony,
 * a nieznana wartość jest podpisem autora gościnnego bez profilu.
 */
import { getEntry } from 'astro:content';
import type { Locale } from '@configs/i18n';
import data from '@data/authors.json';

export interface Author {
  id: string;
  owner?: boolean;
  firstName: string;
  lastName: string;
  /** Ścieżka względem src/data, np. ../assets/images/me/suit-05.webp. */
  photo?: string;
  role: Record<Locale, string>;
  bio: Record<Locale, string>;
  links: Record<'website' | 'facebook' | 'youtube' | 'instagram' | 'linkedin', string>;
}

const authors: Author[] = data;
export const owner = authors.find((author) => author.owner)!;
export const authorName = (author: Author) => `${author.firstName} ${author.lastName}`.trim();

export function findAuthor(value?: string) {
  return value ? authors.find((author) => author.id === value || authorName(author) === value) : owner;
}

/** Zdjęcie z kolekcji treści – do strony trafiają tylko pliki wybrane w profilach. */
export const authorPhoto = async (author: Author) => (await getEntry('authors', author.id))?.data.photo;
