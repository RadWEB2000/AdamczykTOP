import type { AlpineComponent } from 'alpinejs';

/*
 * Formularz kontaktowy (komponent Alpine `contactForm`).
 * Walidacja przy opuszczeniu pola i przy wysyłce, wysyłka POST (FormData) na `endpoint`.
 * DUMMY: pusty `endpoint` = tryb demonstracyjny – udaje wysyłkę i pokazuje podziękowanie.
 * Bez JS formularz wysyła się zwykłym POST-em na `action` (gdy jest ustawiony).
 */

type Field = 'name' | 'email' | 'message' | 'consent';
type Status = 'idle' | 'sending' | 'sent' | 'error';

interface ContactFormOptions {
    endpoint: string;
    messages: { required: string; invalidEmail: string };
}

interface ContactFormState {
    status: Status;
    errors: Partial<Record<Field, string>>;
    touched: Partial<Record<Field, boolean>>;
    validate(field: Field): boolean;
    blur(field: Field): void;
    input(field: Field): void;
    submit(): Promise<void>;
}

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export default function contactForm({ endpoint, messages }: ContactFormOptions): AlpineComponent<ContactFormState> {
    return {
        status: 'idle',
        errors: {},
        touched: {},

        validate(field) {
            const form = this.$refs.form as HTMLFormElement;
            const input = form.elements.namedItem(field) as HTMLInputElement | HTMLTextAreaElement | null;
            if (!input) return true;

            let error = '';
            if (input instanceof HTMLInputElement && input.type === 'checkbox') {
                if (!input.checked) error = messages.required;
            } else if (!input.value.trim()) {
                error = messages.required;
            } else if (field === 'email' && !EMAIL.test(input.value.trim())) {
                error = messages.invalidEmail;
            }

            this.errors = { ...this.errors, [field]: error || undefined };
            input.setAttribute('aria-invalid', String(Boolean(error)));
            return !error;
        },

        blur(field) {
            this.touched = { ...this.touched, [field]: true };
            this.validate(field);
        },

        /** Pole z błędem sprawdzane na bieżąco – komunikat znika w trakcie pisania, a nie przy opuszczeniu pola
         *  (inaczej układ przeskakuje między mousedown a mouseup i klik w kolejne pole przepada). */
        input(field) {
            if (this.errors[field]) this.validate(field);
        },

        async submit() {
            const form = this.$refs.form as HTMLFormElement;
            const fields: Field[] = ['name', 'email', 'message', 'consent'];
            const results = fields.map((f) => this.validate(f));
            const firstInvalid = fields.find((_, i) => !results[i]);
            if (firstInvalid) {
                (form.elements.namedItem(firstInvalid) as HTMLElement | null)?.focus();
                return;
            }

            const data = new FormData(form);
            if (data.get('company_fax')) return; // honeypot – wypełniają go tylko boty

            this.status = 'sending';
            try {
                if (endpoint) {
                    const res = await fetch(endpoint, { method: 'POST', body: data, headers: { Accept: 'application/json' } });
                    if (!res.ok) throw new Error(String(res.status));
                } else {
                    // DUMMY: brak endpointu – symulacja wysyłki
                    await new Promise((resolve) => setTimeout(resolve, 900));
                }
                this.status = 'sent';
                form.reset();
                this.$nextTick(() => (this.$root.querySelector('[role="status"]') as HTMLElement | null)?.focus());
            } catch {
                this.status = 'error';
            }
        },
    };
}
