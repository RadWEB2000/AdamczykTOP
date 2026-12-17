import type { Alpine } from 'alpinejs';
import caseFilters from '@funcs/case-filters';
import contactForm from '@funcs/contact-form';
import linkCalculator from '@funcs/link-calculator';
import locationExplorer from '@funcs/location-explorer';
import seoCalculator from '@funcs/seo-calculator';
import siteNav from '@funcs/site-nav';

/** Rejestracja komponentów Alpine (entrypoint integracji @astrojs/alpinejs). */
export default (Alpine: Alpine) => {
    Alpine.data('siteNav', siteNav);
    Alpine.data('linkCalculator', linkCalculator);
    Alpine.data('caseFilters', caseFilters);
    Alpine.data('contactForm', contactForm);
    Alpine.data('seoCalculator', seoCalculator);
    Alpine.data('locationExplorer', locationExplorer);
};
