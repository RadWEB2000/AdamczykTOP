import type { Translation } from 'vanilla-cookieconsent';
import type { Locale } from '@configs/i18n';

export const cookieTranslations = {
    pl: {
        consentModal: {
            title: 'Pliki cookie',
            description: 'Za Twoją zgodą Google Analytics mierzy ruch, a Microsoft Clarity nagrywa sesje i tworzy mapy kliknięć. Bez zgody używam tylko niezbędnych cookies.',
            acceptAllBtn: 'Akceptuję',
            acceptNecessaryBtn: 'Odrzucam',
            showPreferencesBtn: 'Ustawienia',
        },
        preferencesModal: {
            title: 'Ustawienia cookies',
            acceptAllBtn: 'Akceptuję wszystkie',
            acceptNecessaryBtn: 'Tylko niezbędne',
            savePreferencesBtn: 'Zapisz wybór',
            closeIconLabel: 'Zamknij',
            sections: [
                { description: 'W każdej chwili możesz zmienić wybór w stopce. Po wycofaniu zgody strona odświeży się, aby zatrzymać analitykę.' },
                {
                    title: 'Niezbędne',
                    description: 'Plik cc_cookie zapamiętuje Twój wybór przez 180 dni we wszystkich wersjach językowych.',
                    linkedCategory: 'necessary',
                },
                {
                    title: 'Statystyki i nagrania sesji',
                    description: 'Google Analytics 4 mierzy odwiedziny i źródła ruchu (_ga, _ga_*). Microsoft Clarity rejestruje kliknięcia i przewijanie strony (_clck, _clsk). Dane pomagają mi ulepszać stronę.',
                    linkedCategory: 'analytics',
                },
            ],
        },
    },
    en: {
        consentModal: {
            title: 'Your cookie choices',
            description: 'With your permission, Google Analytics measures traffic and Microsoft Clarity records sessions and creates click maps. The site works even if you decline.',
            acceptAllBtn: 'Accept',
            acceptNecessaryBtn: 'Decline',
            showPreferencesBtn: 'Settings',
        },
        preferencesModal: {
            title: 'Cookie settings',
            acceptAllBtn: 'Accept all',
            acceptNecessaryBtn: 'Necessary only',
            savePreferencesBtn: 'Save choices',
            closeIconLabel: 'Close',
            sections: [
                { description: 'You can change your choices in the footer at any time. Withdrawing consent reloads the page to stop analytics.' },
                {
                    title: 'Necessary',
                    description: 'The cc_cookie cookie remembers your choices for 180 days across all language versions.',
                    linkedCategory: 'necessary',
                },
                {
                    title: 'Analytics and session recordings',
                    description: 'Google Analytics 4 measures visits and traffic sources (_ga, _ga_*). Microsoft Clarity records clicks and scrolling (_clck, _clsk). I use this information to improve the site.',
                    linkedCategory: 'analytics',
                },
            ],
        },
    },
    es: {
        consentModal: {
            title: 'Tus cookies',
            description: 'Con tu permiso, Google Analytics mide el tráfico y Microsoft Clarity graba sesiones y crea mapas de clics. La web sigue funcionando si rechazas estas cookies.',
            acceptAllBtn: 'Aceptar',
            acceptNecessaryBtn: 'Rechazar',
            showPreferencesBtn: 'Configurar',
        },
        preferencesModal: {
            title: 'Configuración de cookies',
            acceptAllBtn: 'Aceptar todas',
            acceptNecessaryBtn: 'Solo necesarias',
            savePreferencesBtn: 'Guardar selección',
            closeIconLabel: 'Cerrar',
            sections: [
                { description: 'Puedes cambiar tu elección en el pie de página en cualquier momento. Si retiras el consentimiento, la página se recargará para detener el análisis.' },
                {
                    title: 'Necesarias',
                    description: 'La cookie cc_cookie recuerda tu elección durante 180 días en todos los idiomas de la web.',
                    linkedCategory: 'necessary',
                },
                {
                    title: 'Estadísticas y grabaciones de sesiones',
                    description: 'Google Analytics 4 mide las visitas y las fuentes de tráfico (_ga, _ga_*). Microsoft Clarity registra los clics y el desplazamiento por la página (_clck, _clsk). Uso estos datos para mejorar la web.',
                    linkedCategory: 'analytics',
                },
            ],
        },
    },
} satisfies Record<Locale, Translation>;
