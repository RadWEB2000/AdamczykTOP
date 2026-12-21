import type { Locale } from '@configs/i18n';

export { CONTACT_EMAIL, CONTACT_ENDPOINT } from '@configs/contact.js';
export const CONTACT_PHONE = '+48 794-100-413';
export const CONTACT_ADDRESS = 'Donatowo 53, 64-020 Czempiń';

export const CONTACT_HOURS = [
    { day: 'weekdays', start: '06:00', end: '20:30' },
    { day: 'saturday', start: '09:00', end: '13:00' },
    { day: 'holidays', start: '10:00', end: '12:00' },
] as const;

export interface ContactContent {
    metaTitle: string;
    metaDescription: string;
    eyebrow: string;
    title: string;
    lede: string;
    direct: string;
    email: string;
    phone: string;
    address: string;
    hours: {
        title: string;
        zone: string;
        days: Record<(typeof CONTACT_HOURS)[number]['day'], { label: string; note?: string }>;
    };
    markets: string;
    steps: { title: string; items: string[] };
    form: {
        name: string;
        email: string;
        website: string;
        market: string;
        services: string;
        servicesHint: string;
        message: string;
        messageHint: string;
        consent: string;
        privacy: string;
        submit: string;
        sending: string;
        required: string;
        invalidEmail: string;
        invalidForm: string;
        success: { title: string; text: string };
        error: string;
    };
}

const pl: ContactContent = {
    metaTitle: 'Kontakt — porozmawiajmy o SEO | Adamczyk.TOP',
    metaDescription: 'Napisz, czym się zajmujesz i na jakim rynku działasz. Odpowiem konkretnymi wnioskami.',
    eyebrow: 'Kontakt',
    title: 'Porozmawiajmy',
    lede: 'Napisz, czym się zajmujesz i na jakim rynku działasz. Odpowiem konkretnymi wnioskami, a nie szablonową ofertą.',
    direct: 'Wolisz bezpośrednio?',
    email: 'E-mail',
    phone: 'Telefon',
    address: 'Adres',
    hours: {
        title: 'Godziny pracy',
        zone: 'Czas w Polsce',
        days: {
            weekdays: { label: 'Poniedziałek–piątek' },
            saturday: { label: 'Sobota', note: 'Tylko dla obecnych klientów' },
            holidays: { label: 'Niedziele i święta', note: 'Tylko w sprawach priorytetowych obecnych klientów' },
        },
    },
    markets: 'Rynki',
    steps: {
        title: 'Co dalej?',
        items: ['Czytam wiadomość i patrzę na Twoją stronę.', 'Wracam z pierwszymi wnioskami i pytaniami.', 'Krótka rozmowa — ustalamy zakres i priorytety.'],
    },
    form: {
        name: 'Imię i nazwisko',
        email: 'E-mail',
        website: 'Adres strony',
        market: 'Rynek',
        services: 'Czego potrzebujesz?',
        servicesHint: 'Wybierz jedną lub kilka usług',
        message: 'Wiadomość',
        messageHint: 'Czym się zajmujesz, jaki masz cel, co już było robione?',
        consent: 'Zgadzam się na przetwarzanie danych w celu odpowiedzi na wiadomość.',
        privacy: 'Polityka prywatności',
        submit: 'Wyślij wiadomość',
        sending: 'Wysyłam…',
        required: 'To pole jest wymagane.',
        invalidEmail: 'Podaj poprawny adres e-mail.',
        invalidForm: 'Sprawdź zaznaczone pola i wyślij wiadomość ponownie.',
        success: { title: 'Dziękuję!', text: 'Wiadomość została wysłana. Odezwę się z konkretami.' },
        error: 'Nie udało się wysłać wiadomości. Spróbuj ponownie albo napisz bezpośrednio na e-mail.',
    },
};

const en: ContactContent = {
    metaTitle: "Contact — let's talk SEO | Adamczyk.TOP",
    metaDescription: "Tell me what you do and which market you're in. I'll reply with concrete findings.",
    eyebrow: 'Contact',
    title: "Let's talk",
    lede: "Tell me what you do and which market you're in. I'll reply with concrete findings, not a template offer.",
    direct: 'Prefer to reach out directly?',
    email: 'Email',
    phone: 'Phone',
    address: 'Address',
    hours: {
        title: 'Working hours',
        zone: 'Polish time',
        days: {
            weekdays: { label: 'Monday–Friday' },
            saturday: { label: 'Saturday', note: 'Existing clients only' },
            holidays: { label: 'Sundays and public holidays', note: 'Priority issues for existing clients only' },
        },
    },
    markets: 'Markets',
    steps: {
        title: 'What happens next?',
        items: ['I read your message and look at your site.', 'I get back with first findings and questions.', 'A short call to agree on scope and priorities.'],
    },
    form: {
        name: 'Full name',
        email: 'Email',
        website: 'Website',
        market: 'Market',
        services: 'What do you need?',
        servicesHint: 'Select one or more services',
        message: 'Message',
        messageHint: 'What do you do, what is your goal, what has been done so far?',
        consent: 'I agree to the processing of my data to reply to this message.',
        privacy: 'Privacy policy',
        submit: 'Send message',
        sending: 'Sending…',
        required: 'This field is required.',
        invalidEmail: 'Enter a valid email address.',
        invalidForm: 'Check the highlighted fields and send your message again.',
        success: { title: 'Thank you!', text: "Your message has been sent. I'll get back to you with specifics." },
        error: 'The message could not be sent. Please try again or email me directly.',
    },
};

const es: ContactContent = {
    metaTitle: 'Contacto — hablemos de SEO | Adamczyk.TOP',
    metaDescription: 'Cuéntame a qué te dedicas y en qué mercado trabajas. Te responderé con conclusiones concretas.',
    eyebrow: 'Contacto',
    title: 'Hablemos',
    lede: 'Cuéntame a qué te dedicas y en qué mercado trabajas. Te responderé con conclusiones concretas, no con una oferta de plantilla.',
    direct: '¿Prefieres escribir directamente?',
    email: 'Correo',
    phone: 'Teléfono',
    address: 'Dirección',
    hours: {
        title: 'Horario de atención',
        zone: 'Hora de Polonia',
        days: {
            weekdays: { label: 'Lunes a viernes' },
            saturday: { label: 'Sábados', note: 'Solo para clientes actuales' },
            holidays: { label: 'Domingos y festivos', note: 'Solo para asuntos prioritarios de clientes actuales' },
        },
    },
    markets: 'Mercados',
    steps: {
        title: '¿Qué pasa después?',
        items: ['Leo tu mensaje y reviso tu web.', 'Te respondo con primeras conclusiones y preguntas.', 'Una llamada corta para acordar alcance y prioridades.'],
    },
    form: {
        name: 'Nombre y apellidos',
        email: 'Correo',
        website: 'Web',
        market: 'Mercado',
        services: '¿Qué necesitas?',
        servicesHint: 'Selecciona uno o varios servicios',
        message: 'Mensaje',
        messageHint: '¿A qué te dedicas, qué objetivo tienes, qué se ha hecho hasta ahora?',
        consent: 'Acepto el tratamiento de mis datos para responder a este mensaje.',
        privacy: 'Política de privacidad',
        submit: 'Enviar mensaje',
        sending: 'Enviando…',
        required: 'Este campo es obligatorio.',
        invalidEmail: 'Introduce un correo válido.',
        invalidForm: 'Revisa los campos marcados y vuelve a enviar el mensaje.',
        success: { title: '¡Gracias!', text: 'Tu mensaje se ha enviado. Te responderé con propuestas concretas.' },
        error: 'No se pudo enviar el mensaje. Inténtalo de nuevo o escríbeme directamente.',
    },
};

export const contactPage: Record<Locale, ContactContent> = { pl, en, es };
