/**
 * Zdjęcia witryny wybierane w panelu Nexus (src/data/site-images.json).
 * Kolekcja przygotowuje pliki, więc do strony trafiają tylko wybrane obrazy.
 */
import { getCollection } from 'astro:content';
import type { ImageMetadata } from 'astro';
import data from '@data/site-images.json';

const files: Record<string, { image: string } | undefined> = data;
const images = new Map<string, ImageMetadata>((await getCollection('images')).map(({ id, data }) => [id, data.image]));

/** Zdjęcie, którego może nie być (np. miasto albo projekt bez własnej grafiki). */
export const findImage = (key: string) => images.get(key);

export const siteImage = (key: string) => {
  const image = images.get(key);
  if (!image) throw new Error(`Brak zdjęcia "${key}" w src/data/site-images.json`);
  return image;
};

/** Nazwa wybranego pliku. */
export const imageFile = (key: string) => files[key]?.image.split('/').at(-1);
