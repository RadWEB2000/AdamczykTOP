/**
 * Osadzone filmy i strony (figure.embed w treści Markdown).
 * Do kliknięcia widać kartę z linkiem i nic nie trafia do zewnętrznego serwisu.
 * Bez JavaScriptu karta pozostaje zwykłym linkiem.
 */
import { DEFAULT_LOCALE, type Locale } from '@configs/i18n';

const notes: Record<Locale, string> = {
  pl: 'Kliknij, aby wczytać z {host}. Serwis może użyć własnych cookies.',
  en: 'Click to load from {host}. The service may use its own cookies.',
  es: 'Haz clic para cargar desde {host}. El servicio puede usar sus propias cookies.',
};
const players = ['www.youtube-nocookie.com', 'player.vimeo.com'];

document.querySelectorAll<HTMLElement>('.prose .embed[data-src]').forEach((figure) => {
  const link = figure.querySelector('a');
  if (!link || !URL.canParse(figure.dataset.src!)) return;
  const url = new URL(figure.dataset.src!);
  if (url.protocol !== 'https:') return;

  const locale = document.documentElement.lang.slice(0, 2) as Locale;
  const note = document.createElement('small');
  note.textContent = (notes[locale] ?? notes[DEFAULT_LOCALE]).replace('{host}', url.hostname.replace(/^(www|player)\./, ''));
  link.append(note);

  link.addEventListener('click', (event) => {
    // Ctrl, Shift i środkowy przycisk nadal otwierają stronę w nowej karcie.
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    if (players.includes(url.hostname)) url.searchParams.set('autoplay', '1');
    const frame = document.createElement('iframe');
    note.remove();
    frame.title = link.textContent!.trim();
    frame.allow = 'autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture; web-share';
    frame.referrerPolicy = 'strict-origin-when-cross-origin';
    frame.src = url.href;
    figure.replaceChildren(frame);
    frame.focus();
  });
});
