/**
 * Wspólna baza pytań (Nexus: Treści → Pytania FAQ) w src/data/faq.json.
 * Lista `faq` w Markdown zawiera pytania z bazy (`id`) albo pytania tylko tej strony (`q`, `a`).
 */
import type { Locale } from '@configs/i18n';
import type { Faq } from '@static/pages/landing';
import data from '@data/faq.json';

type FaqRef = { id: string } | Faq;
const base: { id: string; archived?: boolean; q: Record<Locale, string>; a: Record<Locale, string> }[] = data;

/** Pytania z archiwum i bez wersji w języku strony są pomijane. */
export const faqItems = (items: FaqRef[], locale: Locale): Faq[] =>
  items.flatMap((item) => {
    if (!('id' in item)) return [item];
    const found = base.find(({ id }) => id === item.id);
    return found?.q[locale] && !found.archived && found.a[locale] ? [{ q: found.q[locale], a: found.a[locale] }] : [];
  });
