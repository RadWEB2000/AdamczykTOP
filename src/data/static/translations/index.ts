import type { Locale } from '@configs/i18n';
import en from '@static/translations/en';
import es from '@static/translations/es';
import pl from '@static/translations/pl';

export type Dictionary = typeof pl;

export const translations: Record<Locale, Dictionary> = { en, es, pl };
