import assert from 'node:assert/strict';
import { test } from 'node:test';
import nodemailer from 'nodemailer';
import contact from '../api/contact.js';
import { CONTACT_EMAIL } from '../src/lib/configs/contact.js';

function submit(fields = {}, headers = {}) {
    const body = new FormData();
    const defaults = {
        mode: 'contact', locale: 'pl', name: 'Jan Kowalski', email: 'jan@example.com',
        message: 'Proszę o kontakt', market: 'pl', consent: 'on',
    };
    for (const [key, value] of Object.entries({ ...defaults, ...fields })) {
        for (const item of [value].flat()) body.append(key, item);
    }
    return contact.fetch(new Request('https://adamczyk.top/api/contact', {
        method: 'POST', body, headers: { accept: 'application/json', origin: 'https://adamczyk.top', ...headers },
    }));
}

test('kontakt i kalkulator wysyłają tylko na ustalony adres, bez połączenia z Gmail podczas testu', async (t) => {
    const original = process.env.GMAIL_APP_PASSWORD;
    t.after(() => {
        if (original === undefined) delete process.env.GMAIL_APP_PASSWORD;
        else process.env.GMAIL_APP_PASSWORD = original;
    });
    const messages = [];
    const smtp = t.mock.method(nodemailer, 'createTransport', () => ({
        async sendMail(mail) {
            messages.push(mail);
            return { accepted: [CONTACT_EMAIL] };
        },
    }));
    delete process.env.GMAIL_APP_PASSWORD;
    assert.equal((await submit()).status, 503);
    process.env.GMAIL_APP_PASSWORD = 'test only';
    for (const fields of [
        { name: ' ' }, { email: 'invalid' }, { message: ' ' }, { consent: '' },
        { company_fax: 'spam' }, { verification_note: 'spam' },
        { email: 'jan@example.com\r\nCc: test@example.com' },
    ]) assert.equal((await submit(fields)).status, 400);
    assert.equal((await submit({}, { origin: 'https://example.org' })).status, 403);
    assert.equal(smtp.mock.callCount(), 0);

    const result = await submit({ services: ['SEO', 'Audyt'], to: 'someone@example.org' });
    assert.deepEqual(await result.json(), { ok: true });
    assert.equal(messages[0].to, CONTACT_EMAIL);
    assert.equal(messages[0].replyTo.address, 'jan@example.com');
    assert.match(messages[0].text, /SEO, Audyt/);
    assert.match(messages[0].subject, /Kontakt.*PL/);

    const quote = 'SEO\n– Audyt\n= 2 000 zł';
    await submit({ mode: 'quote', locale: 'es', quote });
    assert.match(messages[1].subject, /Wycena.*ES/);
    assert.ok(messages[1].text.includes(quote));
    await submit({ mode: 'quote', locale: 'en', quote, message: 'Hello\n' + quote });
    assert.equal(messages[2].text.split(quote).length, 2);

    smtp.mock.mockImplementation(() => ({ sendMail: async () => ({ accepted: [] }) }));
    const rejected = await submit();
    assert.equal(rejected.status, 502);
    assert.deepEqual(await rejected.json(), { ok: false });
});
