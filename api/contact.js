import nodemailer from 'nodemailer';
import { CONTACT_EMAIL } from '../src/lib/configs/contact.js';

// Ograniczenie na pojedynczą instancję funkcji. Nie przechowujemy treści zgłoszeń.
const clients = new Map();
function rateLimited(ip) {
    if (!ip) return false;
    const now = Date.now();
    const entry = clients.get(ip);
    if (entry && now < entry.until) return ++entry.count > 5;
    if (clients.size >= 1000) clients.delete(clients.keys().next().value);
    clients.set(ip, { count: 1, until: now + 60_000 });
    return false;
}

function prepareMail(data) {
    const read = (key) => data.get(key)?.trim().replace(/\r\n/g, '\n') ?? '';
    const mode = read('mode');
    const locale = read('locale');
    const name = read('name');
    const email = read('email');
    const website = read('website');
    const market = read('market');
    const services = data.getAll('services');
    const message = read('message');
    const quote = read('quote');

    if (
        !['contact', 'quote'].includes(mode) || !['pl', 'en', 'es'].includes(locale) ||
        !name || name.length > 160 || !message || message.length > 10000 ||
        email.length > 254 || !/^[^\s@,;<>"]+@[a-z0-9.-]+\.[a-z]{2,}$/i.test(email) ||
        website.length > 2048 || market.length > 32 || quote.length > 4000 ||
        services.length > 20 || services.some(s => s.length > 200) ||
        [name, email, website, market, ...services].some(s => /[\x00-\x1f\x7f]/.test(s)) ||
        read('consent') !== 'on' || read('verification_note') || read('company_fax')
    ) return null;

    const type = mode === 'quote' ? 'Wycena z kalkulatora' : 'Kontakt';
    const text = [
        'Nadawca: ' + name,
        'E-mail: ' + email,
        website && 'Strona: ' + website,
        market && 'Rynek: ' + market.toUpperCase(),
        services.length && 'Usługi: ' + services.join(', '),
        '\nWiadomość:\n' + message,
        // Kalkulator dodaje podsumowanie również do edytowalnej wiadomości.
        mode === 'quote' && quote && !message.includes(quote) && '\nWycena:\n' + quote,
    ].filter(Boolean).join('\n');

    return {
        from: { name: 'Adamczyk.TOP', address: CONTACT_EMAIL },
        to: CONTACT_EMAIL,
        replyTo: { address: email, name },
        subject: 'Adamczyk.TOP | ' + type + ' | ' + locale.toUpperCase(),
        text,
    };
}

export default {
    async fetch(request) {
        const headers = request.headers;
        const response = (status, locale = 'pl') => {
            const ok = status === 200;
            if (headers.get('accept')?.includes('application/json')) {
                return Response.json({ ok }, { status });
            }
            // Zwykły POST w przeglądarce bez JavaScriptu.
            const [sent, error] = {
                pl: ['Wysłano wiadomość.', 'Nie udało się wysłać wiadomości. Napisz na'],
                en: ['Message sent.', 'Message could not be sent. Please email'],
                es: ['Mensaje enviado.', 'No se pudo enviar el mensaje. Escribe a'],
            }[locale];
            return new Response(ok ? sent : error + ' ' + CONTACT_EMAIL, { status });
        };

        if (request.method !== 'POST') return new Response(null, { status: 405, headers: { Allow: 'POST' } });
        if (headers.has('origin') && headers.get('origin') !== new URL(request.url).origin) return response(403);
        if (Number(headers.get('content-length')) > 128 * 1024) return response(413);
        if (rateLimited(headers.get('x-real-ip'))) return response(429);

        let data;
        try {
            data = await request.formData();
        } catch {
            return response(400);
        }
        for (const value of data.values()) if (typeof value !== 'string') return response(400);
        const locale = ['pl', 'en', 'es'].includes(data.get('locale')) ? data.get('locale') : 'pl';
        const mail = prepareMail(data);
        if (!mail) return response(400, locale);

        const pass = process.env.GMAIL_APP_PASSWORD?.replace(/\s/g, '');
        if (!pass) return response(503, locale);
        try {
            const smtp = nodemailer.createTransport({
                host: 'smtp.gmail.com',
                port: 465,
                secure: true,
                auth: { user: CONTACT_EMAIL, pass },
                connectionTimeout: 8000,
                greetingTimeout: 5000,
                socketTimeout: 12000,
            });
            const result = await smtp.sendMail(mail);
            return response(result.accepted.length ? 200 : 502, locale);
        } catch (error) {
            console.error('Gmail SMTP', error.code, error.responseCode);
            return response(502, locale);
        }
    },
};
