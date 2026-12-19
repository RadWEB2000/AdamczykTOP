import type { APIRoute } from 'astro';
import { LOCALES } from '@configs/i18n';

export const GET: APIRoute = ({ site }) => {
  const maps = LOCALES.map((locale) => `Sitemap: ${new URL(`/sitemap-${locale}.xml`, site).href}`);
  return new Response(`User-agent: *\nAllow: /\n\n${maps.join('\n')}\n`, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
