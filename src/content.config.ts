import { defineCollection } from 'astro:content';
import { file, glob } from 'astro/loaders';
import { z } from 'astro/zod';

/** Pytanie tylko tej strony (`q`, `a`) albo pytanie ze wspólnej bazy src/data/faq.json (`id`); tekst zwraca @funcs/faq. */
const faq = z.array(
  z.union([z.object({ id: z.string().trim().min(1) }), z.object({ q: z.string().trim().min(1), a: z.string().trim().min(1) })]),
);

/**
 * Opisy case studies (Markdown), osobno dla każdego języka:
 *   src/content/case-studies/<język>/<slug>.md   (slug = projekt z @static/case-studies)
 * Dane projektu (nazwa, zrzut, filtry, wyniki) są w @static/case-studies – tutaj tylko artykuł.
 * Brak pliku = „opis w przygotowaniu”.
 */
const caseStudies = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/case-studies' }),
  schema: z.object({
    /** Lead pod tytułem – zastępuje domyślny („działalność · miejsce”). */
    lede: z.string().optional(),
  }),
});

/**
 * Blog: src/content/blog/<język>/<slug>.md  (slug = adres wpisu w danym języku).
 * Tłumaczenia jednego wpisu łączy `translationKey` – przełącznik języka prowadzi do odpowiednika.
 */
const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      metaTitle: z.string().trim().min(1).optional(),
      description: z.string(),
      date: z.coerce.date(),
      updated: z.coerce.date().optional(),
      /** knowledge – Wiedza · news – Newsy · updates – Aktualności */
      category: z.enum(['knowledge', 'news', 'updates']),
      /** Tagi widoczne na blogu, w języku wpisu. */
      tags: z.array(z.string().trim().min(1)).default([]).transform((tags) => [...new Set(tags)]),
      translationKey: z.string(),
      cover: image().optional(),
      ogImage: image().optional(),
      /** Identyfikator z src/data/authors.json. Bez nadpisania korzystamy z profilu właściciela strony. */
      author: z.string().trim().min(1).optional(),
      authorBio: z.string().optional(),
      faq: faq.default([]),
      draft: z.boolean().default(false),
      /** Usługi, których dotyczy wpis (klucze działań: audit, technical, speed, schema, migration, content, links, local, international, ecommerce, ai). */
      services: z.array(z.string()).default([]),
      /** Specjalizacje (klucze stron): country:pl, city:Q270, platform:wordpress, business:ecommerce, industry:0… */
      topics: z.array(z.string()).default([]),
    }),
});

/**
 * Dodatkowa treść stron usług i specjalizacji (opcjonalna):
 *   src/content/pages/<adres strony bez języka>.md, np. pages/pl/uslugi/audyt/seo.md
 * Szablon strony działa bez pliku; plik dokłada artykuł pod nagłówkiem.
 */
const pages = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/pages' }),
  schema: z.object({
    /** Tylko dzielnice (<adres miasta>/<dzielnica>.md): nazwa. Taki plik tworzy nową stronę pod miastem. */
    title: z.string().trim().min(1).optional(),
    /** Lead – zastępuje domyślny z szablonu. */
    lede: z.string().optional(),
    /** Opis do meta description. */
    description: z.string().optional(),
    /** FAQ strony – zastępuje szablonowe. */
    faq: faq.optional(),
  }),
});

/** Autorzy wpisów – pełne dane i opis pól w @funcs/authors. Kolekcja przygotowuje zdjęcia. */
const authors = defineCollection({
  loader: file('src/data/authors.json'),
  schema: ({ image }) => z.object({ photo: image().optional() }),
});

/** Opinie – pełne dane i opis pól w @funcs/testimonials. Kolekcja przygotowuje zdjęcia. */
const testimonials = defineCollection({
  loader: file('src/data/testimonials.json', { parser: (text) => JSON.parse(text).list }),
  schema: ({ image }) => z.object({ photo: image().optional() }),
});

/** Zdjęcia stron, logotypy i grafiki projektów – klucze opisuje @funcs/images. */
const images = defineCollection({
  loader: file('src/data/site-images.json'),
  schema: ({ image }) => z.object({ image: image() }),
});

export const collections = { caseStudies, blog, pages, authors, testimonials, images };
