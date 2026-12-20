import * as CookieConsent from 'vanilla-cookieconsent';
import { DEFAULT_LOCALE } from '@configs/i18n';
import { cookieTranslations } from '@static/cookie-consent';

declare global {
    interface Window {
        dataLayer: unknown[];
        gtag: (...args: unknown[]) => void;
        clarity?: (...args: unknown[]) => void;
        'ga-disable-G-XJSKWPBJ4R'?: boolean;
    }
}

// Kontener zawiera wyłącznie GA4 i Clarity. Bez zgody nie pobieramy nawet gtm.js.
window.dataLayer = window.dataLayer || [];
window.gtag = function () {
    window.dataLayer.push(arguments);
};
window.gtag('consent', 'default', {
    analytics_storage: 'denied',
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
});

let analyticsStarted = false;

function clearAnalyticsCookies() {
    CookieConsent.eraseCookies([/^_ga(?:_|$)/, '_gid', '_clck', '_clsk']);
}

// GTM wczytuje Clarity asynchronicznie. Kolejka przekazuje wybór już przy starcie sesji.
function grantClarityAnalytics() {
    const queue: IArguments[] = [];
    window.clarity ??= Object.assign(function () {
        queue.push(arguments);
    }, { q: queue });
    window.clarity('consentv2', { analytics_Storage: 'granted', ad_Storage: 'denied' });
}

function applyConsent() {
    if (CookieConsent.acceptedCategory('analytics')) {
        if (analyticsStarted) return;
        analyticsStarted = true;
        window.gtag('consent', 'update', { analytics_storage: 'granted' });
        grantClarityAnalytics();
        window.gtag('js', new Date());
        const script = document.createElement('script');
        script.async = true;
        script.src = 'https://www.googletagmanager.com/gtm.js?id=GTM-PK2SFRNJ';
        document.head.append(script);
    } else {
        if (analyticsStarted) {
            window['ga-disable-G-XJSKWPBJ4R'] = true;
            window.gtag('consent', 'update', { analytics_storage: 'denied' });
            window.clarity?.('consentv2', { analytics_Storage: 'denied', ad_Storage: 'denied' });
        }
        clearAnalyticsCookies();
        // Po cofnięciu zgody usuwamy także działające już skrypty i nasłuchy.
        if (analyticsStarted) window.location.reload();
    }
}

CookieConsent.run({
    mode: 'opt-in',
    hideFromBots: false,
    cookie: { expiresAfterDays: 180 },
    categories: {
        necessary: { enabled: true, readOnly: true },
        analytics: {},
    },
    guiOptions: {
        consentModal: { layout: 'box wide', position: 'bottom right', equalWeightButtons: true },
        preferencesModal: { layout: 'box', equalWeightButtons: true },
    },
    language: { default: DEFAULT_LOCALE, autoDetect: 'document', translations: cookieTranslations },
    onConsent: applyConsent,
    onChange: applyConsent,
}).then(() => {
    // Pierwsza wizyta po migracji lub wygaśnięciu wyboru.
    if (!CookieConsent.validConsent()) clearAnalyticsCookies();
});

// Po powrocie do karty uwzględnij wybór zmieniony w innej karcie lub podczas nawigacji.
function syncConsent() {
    const saved = CookieConsent.getCookie('categories');
    if (analyticsStarted !== !!saved?.includes('analytics')) window.location.reload();
}

window.addEventListener('pageshow', (event) => {
    if (event.persisted) syncConsent();
});
document.addEventListener('visibilitychange', () => {
    if (!document.hidden) syncConsent();
});
