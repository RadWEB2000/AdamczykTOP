/**
 * Zdjęcia miast z Wikimedia Commons (obraz P18 z Wikidata) + dane autora i licencji do podpisu.
 * Pobiera miniatury 1600 px do src/assets/images/cities/<id>.webp i zapisuje src/data/static/locations/photos.ts.
 * Uruchamiane ręcznie: `node scripts/fetch-city-photos.mjs [Q270 Q31487 …]` (domyślnie miasta z menu).
 */
import { writeFileSync, mkdirSync, existsSync, readFileSync } from 'node:fs';
import sharp from 'sharp';

const UA = { 'User-Agent': 'static-site-build/1.0 (city photos)' };
const IMG = new URL('../src/assets/images/cities/', import.meta.url);
const OUT = new URL('../src/data/static/locations/photos.ts', import.meta.url);
mkdirSync(IMG, { recursive: true });

const MENU = [
  'Q270', 'Q31487', 'Q1799', 'Q268', 'Q1792', 'Q580', 'Q588', 'Q393',
  'Q60', 'Q65', 'Q1297', 'Q16555', 'Q8652', 'Q16559', 'Q62', 'Q100',
  'Q2807', 'Q1492', 'Q8818', 'Q8717', 'Q8851', 'Q8692', 'Q10305', 'Q11959',
];
const ids = process.argv.slice(2).length ? process.argv.slice(2) : MENU;

const getJson = async (url, tries = 5) => {
  for (let i = 0; i < tries; i++) {
    const res = await fetch(url, { headers: UA });
    const text = await res.text();
    try {
      return JSON.parse(text);
    } catch {
      await new Promise((r) => setTimeout(r, 5000 * (i + 1)));
    }
  }
  throw new Error(`Nie udało się pobrać: ${url}`);
};

const strip = (html = '') => html.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();

const previous = existsSync(OUT) ? JSON.parse(readFileSync(OUT, 'utf8').match(/= (\{[\s\S]*\});/)?.[1] ?? '{}') : {};
const photos = { ...previous };

for (const id of ids) {
  const wd = await getJson(`https://www.wikidata.org/wiki/Special:EntityData/${id}.json`);
  const file = wd.entities[id].claims.P18?.[0]?.mainsnak.datavalue.value;
  if (!file) {
    console.log(id, 'brak zdjęcia');
    continue;
  }
  const api = `https://commons.wikimedia.org/w/api.php?action=query&format=json&prop=imageinfo&iiprop=url|extmetadata&iiurlwidth=1600&titles=${encodeURIComponent(`File:${file}`)}`;
  const page = Object.values((await getJson(api)).query.pages)[0];
  const info = page.imageinfo[0];
  const meta = info.extmetadata;
  const target = new URL(`${id}.webp`, IMG);
  if (existsSync(target)) {
    photos[id] = { author: strip(meta.Artist?.value) || 'Wikimedia Commons', license: strip(meta.LicenseShortName?.value) || '', source: info.descriptionurl };
    await new Promise((r) => setTimeout(r, 1500));
    continue;
  }
  const res = await fetch(info.thumburl, { headers: UA });
  if (!res.ok) {
    console.log(id, 'błąd pobierania', res.status);
    continue;
  }
  await sharp(Buffer.from(await res.arrayBuffer())).resize({ width: 1600, height: 1100, fit: 'inside', withoutEnlargement: true }).webp({ quality: 78 }).toFile(target);
  photos[id] = {
    author: strip(meta.Artist?.value) || 'Wikimedia Commons',
    license: strip(meta.LicenseShortName?.value) || '',
    source: info.descriptionurl,
  };
  console.log(id, file, '→', photos[id].license, photos[id].author.slice(0, 40));
  await new Promise((r) => setTimeout(r, 2500));
}

writeFileSync(
  OUT,
  `/* Plik generowany przez scripts/fetch-city-photos.mjs. Zdjęcia: Wikimedia Commons (autor i licencja w podpisie). */\n` +
    `export interface CityPhotoCredit { author: string; license: string; source: string }\n\n` +
    `export const CITY_PHOTOS: Record<string, CityPhotoCredit> = ${JSON.stringify(photos, null, 2)};\n`,
);
