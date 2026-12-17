export const LOCALES = ['pl','en','es'] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE:Locale = 'pl';
export const LOCALE_LABELS:Record<Locale,string> = {
    pl:'Polski',
    en:'English',
    es:'Español'
}
export const LOCALE_HTML_LANG : Record<Locale, string> = {
    pl:'pl',
    en:'en',
    es:'es'
}