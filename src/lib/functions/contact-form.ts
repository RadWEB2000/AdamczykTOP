import type { AlpineComponent } from 'alpinejs';

type Field = 'name' | 'email' | 'message' | 'consent';
type Status = 'idle' | 'invalid' | 'sending' | 'sent' | 'error';

interface ContactFormOptions {
    messages: { required: string; invalidEmail: string };
}

interface ContactFormState {
    status: Status;
    errors: Partial<Record<Field, string>>;
    touched: Partial<Record<Field, boolean>>;
    validate(field: Field): boolean;
    blur(field: Field): void;
    input(field: Field): void;
    send(): Promise<void>;
}

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export default function contactForm({ messages }: ContactFormOptions): AlpineComponent<ContactFormState> {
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
            if (this.status === 'invalid' && !Object.values(this.errors).some(Boolean)) this.status = 'idle';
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

        async send() {
            if (this.status === 'sending' || this.status === 'sent') return;
            const form = this.$refs.form as HTMLFormElement;
            try {
                const fields: Field[] = ['name', 'email', 'message', 'consent'];
                const results = fields.map((f) => this.validate(f));
                const firstInvalid = fields.find((_, i) => !results[i]);
                if (firstInvalid) {
                    this.status = 'invalid';
                    this.$nextTick(() => (form.elements.namedItem(firstInvalid) as HTMLElement | null)?.focus());
                    return;
                }

                this.status = 'sending';
                const res = await fetch(form.action, {
                    method: 'POST',
                    body: new FormData(form),
                    headers: { Accept: 'application/json' },
                    signal: AbortSignal.timeout(30000),
                });
                if (!res.ok || (await res.json()).ok !== true) throw new Error('Mail submission failed');
                this.status = 'sent';
                form.reset();
                this.$nextTick(() => (this.$root.querySelector('[role="status"]') as HTMLElement | null)?.focus());
            } catch {
                this.status = 'error';
                this.$nextTick(() => this.$refs.sendError.focus());
            }
        },
    };
}
