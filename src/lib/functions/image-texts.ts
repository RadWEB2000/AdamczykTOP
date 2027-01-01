/** Alt i title zdjęć wpisane w panelu Nexus (src/data/image-texts.json). */
import type { ImageMetadata } from 'astro';
import { DEFAULT_LOCALE, type Locale } from '@configs/i18n';
import data from '@data/image-texts.json';

interface ImageText {
  alt?: string;
  title?: string;
}

const texts: Record<string, Partial<Record<Locale, ImageText>> | undefined> = data;

// Zdjęcia mają w Astro ścieżkę pliku (fsPath, poza typami), a pliki SVG tylko adres.
const drawings = new Map(
  Object.entries(import.meta.glob<ImageMetadata>('/src/assets/images/**/*.svg', { eager: true, import: 'default' })).map(
    ([file, { src }]) => [src, file],
  ),
);

export const imageText = (image: ImageMetadata, locale: string = DEFAULT_LOCALE): ImageText => {
  const file = (image as ImageMetadata & { fsPath?: string }).fsPath ?? drawings.get(image.src);
  if (!file) throw new Error(`Nie znaleziono pliku obrazu ${image.src}`);
  const id = file.replaceAll('\\', '/').split('/src/').at(-1)!;
  return texts[id]?.[locale as Locale] ?? {};
};
