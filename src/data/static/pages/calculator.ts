import type { Locale } from '@configs/i18n';

/*
 * Strona kalkulatorów (PL / EN / ES).
 * Kalkulator link buildingu – prawdziwa reguła (+15%), teksty w home.ts → calculator.
 * DUMMY: kalkulator SEO – stawki bazowe i mnożniki są przykładowe, do podmiany na cennik.
 */

export interface SeoCalculatorContent {
    eyebrow: string;
    title: string;
    lede: string;
    pages: string;
    pagesHint: string;
    market: string;
    competition: string;
    competitionLevels: [string, string, string];
    content: string;
    links: string;
    result: string;
    perMonth: string;
    note: string;
    currency: string;
    numberLocale: string;
    /** DUMMY: stawka bazowa / mies. w walucie rynku. */
    base: number;
}

export interface QuoteContent {
    ask: string;
    eyebrow: string;
    title: string;
    lede: string;
    empty: string;
    selected: string;
    intro: string;
    yes: string;
    no: string;
    submit: string;
    other: string;
}

export interface CalculatorContent {
    quote: QuoteContent;
    metaTitle: string;
    metaDescription: string;
    eyebrow: string;
    title: string;
    lede: string;
    seo: SeoCalculatorContent;
}

const pl: CalculatorContent = {
    quote: {
        ask: 'Zapytaj o tę wycenę',
        eyebrow: 'Zapytanie o wycenę',
        title: 'Wyślij wynik — odpowiem konkretną ofertą.',
        lede: 'Kliknij „Zapytaj o tę wycenę” w kalkulatorze, a jego ustawienia i wynik trafią do wiadomości. Wystarczy dopisać adres strony.',
        empty: 'Nie wybrano jeszcze wyceny — ustaw kalkulator powyżej i kliknij „Zapytaj o tę wycenę”.',
        selected: 'Wycena, o którą pytasz',
        intro: 'Dzień dobry, interesuje mnie wycena:',
        yes: 'tak',
        no: 'nie',
        submit: 'Wyślij zapytanie',
        other: 'Pytanie niezwiązane z wyceną? Napisz przez stronę kontaktu.',
    },
    metaTitle: 'Kalkulator SEO i link buildingu | Adamczyk.TOP',
    metaDescription: 'Oszacuj miesięczny budżet SEO i policz koszt link buildingu (budżet na publikacje + 15%).',
    eyebrow: 'Kalkulatory',
    title: 'Kalkulator',
    lede: 'Szybka wycena przed rozmową: orientacyjny budżet SEO i dokładny koszt link buildingu.',
    seo: {
        eyebrow: 'Kalkulator SEO',
        title: 'Ile kosztuje SEO dla Twojej strony?',
        lede: 'Zaznacz, jak wygląda Twój projekt. Wynik to orientacyjny przedział — dokładną wycenę podaję po analizie strony.',
        pages: 'Wielkość strony',
        pagesHint: 'liczba podstron',
        market: 'Rynek',
        competition: 'Konkurencja w branży',
        competitionLevels: ['Niska', 'Średnia', 'Wysoka'],
        content: 'Tworzenie treści',
        links: 'Link building',
        result: 'Szacowany budżet',
        perMonth: '/ mies.',
        note: 'Wycena orientacyjna (DUMMY – przykładowy cennik).',
        currency: 'PLN',
        numberLocale: 'pl-PL',
        base: 1500,
    },
};

const en: CalculatorContent = {
    quote: {
        ask: 'Ask about this quote',
        eyebrow: 'Quote request',
        title: 'Send the result — I will reply with a specific offer.',
        lede: 'Click “Ask about this quote” in a calculator and its settings and result will be added to your message. Just add your website.',
        empty: 'No quote selected yet — set up a calculator above and click “Ask about this quote”.',
        selected: 'The quote you are asking about',
        intro: 'Hi, I am interested in this quote:',
        yes: 'yes',
        no: 'no',
        submit: 'Send request',
        other: 'Question not about pricing? Use the contact page.',
    },
    metaTitle: 'SEO cost & link building calculator | Adamczyk.TOP',
    metaDescription: 'Estimate your monthly SEO budget and work out link building costs (publication budget + 15%).',
    eyebrow: 'Calculators',
    title: 'Calculators',
    lede: 'A quick estimate before we talk: a ballpark SEO budget and the exact cost of link building.',
    seo: {
        eyebrow: 'SEO cost calculator',
        title: 'How much does SEO cost for your site?',
        lede: 'Describe your project. The result is a ballpark range — I give an exact quote after reviewing your site.',
        pages: 'Site size',
        pagesHint: 'number of pages',
        market: 'Market',
        competition: 'Competition in your industry',
        competitionLevels: ['Low', 'Medium', 'High'],
        content: 'Content creation',
        links: 'Link building',
        result: 'Estimated budget',
        perMonth: '/ mo',
        note: 'Ballpark estimate (DUMMY – sample pricing).',
        currency: 'USD',
        numberLocale: 'en-US',
        base: 400,
    },
};

const es: CalculatorContent = {
    quote: {
        ask: 'Pedir este presupuesto',
        eyebrow: 'Solicitud de presupuesto',
        title: 'Envía el resultado y te responderé con una oferta concreta.',
        lede: 'Haz clic en «Pedir este presupuesto» en una calculadora y sus ajustes y resultado se añadirán al mensaje. Solo falta tu web.',
        empty: 'Aún no has elegido presupuesto: configura una calculadora y haz clic en «Pedir este presupuesto».',
        selected: 'El presupuesto que solicitas',
        intro: 'Hola, me interesa este presupuesto:',
        yes: 'sí',
        no: 'no',
        submit: 'Enviar solicitud',
        other: '¿Tu pregunta no es sobre precios? Escríbeme desde la página de contacto.',
    },
    metaTitle: 'Calculadora SEO y de link building | Adamczyk.TOP',
    metaDescription: 'Estima tu presupuesto SEO mensual y calcula el coste del link building (presupuesto + 15%).',
    eyebrow: 'Calculadoras',
    title: 'Calculadora',
    lede: 'Una estimación rápida antes de hablar: presupuesto SEO orientativo y coste exacto del link building.',
    seo: {
        eyebrow: 'Calculadora SEO',
        title: '¿Cuánto cuesta el SEO para tu web?',
        lede: 'Describe tu proyecto. El resultado es un rango orientativo: el precio exacto lo doy tras analizar tu web.',
        pages: 'Tamaño de la web',
        pagesHint: 'número de páginas',
        market: 'Mercado',
        competition: 'Competencia en tu sector',
        competitionLevels: ['Baja', 'Media', 'Alta'],
        content: 'Creación de contenidos',
        links: 'Link building',
        result: 'Presupuesto estimado',
        perMonth: '/ mes',
        note: 'Estimación orientativa (DUMMY – tarifas de ejemplo).',
        currency: 'EUR',
        numberLocale: 'es-ES',
        base: 380,
    },
};

export const calculatorPage: Record<Locale, CalculatorContent> = { pl, en, es };
