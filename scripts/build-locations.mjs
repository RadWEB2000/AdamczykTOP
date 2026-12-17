/**
 * Buduje src/data/static/locations/generated.ts: miasta (nazwy PL/EN/ES, populacja, region, jednostka 2. rzędu,
 * współrzędne na mapie) + kontury regionów jako ścieżki SVG.
 *
 * Wejście: scripts/.cache/cities-<kraj>.json (scripts/fetch-cities.mjs) i *-regions.geojson:
 *   pl – województwa  (github.com/ppatrzyk/polska-geojson)
 *   es – comunidades  (github.com/codeforgermany/click_that_hood)
 *   us – stany        (github.com/PublicaMundi/MappingAPI)
 * Uruchamiane ręcznie: `node scripts/build-locations.mjs`.
 */
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';

const CACHE = new URL('./.cache/', import.meta.url);
const OUT = new URL('../src/data/static/locations/', import.meta.url);
const read = (f) => JSON.parse(readFileSync(new URL(f, CACHE), 'utf8'));
const WIDTH = 1000;

/* ── Korekty danych z Wikidata ── */

/** Rekordy, które nie są miastami albo mają błędną populację. */
const EXCLUDE = new Set([
  'Q3114019', // Konurbacja górnośląska
  'Q1993034', 'Q1905512', 'Q619690', 'Q1312589', // błędne populacje (ES)
  'Q683705', 'Q5351808', // obszary metropolitalne
  'Q18094', 'Q41211', 'Q39450', // Honolulu, San Juan, Anchorage – poza mapą kontynentalnych USA
]);
/** Stara populacja w Wikidata, ale miasto wciąż powyżej progu. */
const KEEP_OLD = new Set(['Q43668', 'Q49239', 'Q40435']); // Louisville, Toledo, Buffalo
/** Miasta, których zapytanie nie złapało (inna klasa w Wikidata). */
const EXTRA = { us: ['Q65', 'Q8652'] }; // Los Angeles, Miami

/** Region źle przypisany przez uproszczone granice (miasta na granicy stanów). */
const REGION_FIX = { Q16562: 'Texas', Q43196: 'Ohio' }; // El Paso, Cincinnati
/** Miasta w kilku hrabstwach – Wikidata zwraca je w przypadkowej kolejności; tu hrabstwo główne. */
const county = (n) => ({ pl: `Hrabstwo ${n}`, en: `${n} County`, es: `Condado de ${n}` });
const UNIT_FIX = {
  Q16558: county('Tarrant'), // Fort Worth
  Q34863: county('Oklahoma'), // Oklahoma City
  Q44989: county('Tulsa'),
  Q23556: county('Fulton'), // Atlanta
  Q49242: county('Nueces'), // Corpus Christi
  Q49246: county('Arapahoe'), // Aurora
};
/** Nazwy z dopiskami w Wikidata. */
const cleanName = (s) => s?.replace(/\s*\(.*\)$/, '').replace(/, .*Voivodeship$/, '');

/** Wspólnoty jednoprowincjonalne – prowincja = wspólnota. */
const ES_SINGLE_PROVINCE = {
  'Comunidad de Madrid': { pl: 'Madryt', en: 'Madrid', es: 'Madrid' },
  'Región de Murcia': { pl: 'Murcja', en: 'Murcia', es: 'Murcia' },
  'Islas Baleares': { pl: 'Baleary', en: 'Balearic Islands', es: 'Islas Baleares' },
  Asturias: { pl: 'Asturia', en: 'Asturias', es: 'Asturias' },
  Navarra: { pl: 'Nawarra', en: 'Navarre', es: 'Navarra' },
  Cantabria: { pl: 'Kantabria', en: 'Cantabria', es: 'Cantabria' },
  'La Rioja': { pl: 'La Rioja', en: 'La Rioja', es: 'La Rioja' },
};

const ES_REGION_NAMES = {
  'Castilla-Leon': 'Castilla y León', 'Cataluña': 'Cataluña', Ceuta: 'Ceuta', Murcia: 'Región de Murcia',
  'La Rioja': 'La Rioja', Baleares: 'Islas Baleares', Canarias: 'Canarias', Cantabria: 'Cantabria',
  Andalucia: 'Andalucía', Asturias: 'Asturias', Valencia: 'Comunidad Valenciana', Melilla: 'Melilla',
  Navarra: 'Navarra', Galicia: 'Galicia', Aragon: 'Aragón', Madrid: 'Comunidad de Madrid',
  Extremadura: 'Extremadura', 'Castilla-La Mancha': 'Castilla-La Mancha', 'Pais Vasco': 'País Vasco',
};

/* ── Rzutowanie ── */

const rad = (d) => (d * Math.PI) / 180;

/** USA: Albers equal-area (równoleżniki 29.5° i 45.5°). */
const albers = (() => {
  const [p1, p2, p0, l0] = [rad(29.5), rad(45.5), rad(37.5), rad(-96)];
  const n = (Math.sin(p1) + Math.sin(p2)) / 2;
  const C = Math.cos(p1) ** 2 + 2 * n * Math.sin(p1);
  const r0 = Math.sqrt(C - 2 * n * Math.sin(p0)) / n;
  return ([lon, lat]) => {
    const r = Math.sqrt(C - 2 * n * Math.sin(rad(lat))) / n;
    const t = n * (rad(lon) - l0);
    return [r * Math.sin(t), -(r0 - r * Math.cos(t))];
  };
})();

/** Wyspy Kanaryjskie przesunięte pod półwysep (ramka-wstawka). */
const CANARY = { dLon: 9, dLat: 5.5 };
const isCanary = ([lon]) => lon < -12;

const PROJECTIONS = {
  pl: ([lon, lat]) => [lon * Math.cos(rad(52)), -lat],
  es: ([lon, lat]) => {
    const [x, y] = isCanary([lon, lat]) ? [lon + CANARY.dLon, lat + CANARY.dLat] : [lon, lat];
    return [x * Math.cos(rad(40)), -y];
  },
  us: albers,
};

/* ── Geometria ── */

const polygonsOf = (geometry) => (geometry.type === 'Polygon' ? [geometry.coordinates] : geometry.coordinates);

const inRing = ([x, y], ring) => {
  let inside = false;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const [xi, yi] = ring[i];
    const [xj, yj] = ring[j];
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) inside = !inside;
  }
  return inside;
};

const inFeature = (pt, f) => polygonsOf(f.geometry).some(([outer, ...holes]) => inRing(pt, outer) && !holes.some((h) => inRing(pt, h)));

const distToFeature = ([x, y], f) =>
  Math.min(...polygonsOf(f.geometry).flatMap(([outer]) => outer.map(([a, b]) => (a - x) ** 2 + (b - y) ** 2)));

const ringArea = (pts) => Math.abs(pts.reduce((s, [x, y], i) => { const [nx, ny] = pts[(i + 1) % pts.length]; return s + x * ny - nx * y; }, 0) / 2);

/** Uproszczenie: pomija punkty bliżej niż `tol` od poprzedniego; odrzuca bardzo małe wyspy. */
const simplify = (pts, tol) => {
  const out = [pts[0]];
  for (const p of pts.slice(1)) {
    const [px, py] = out[out.length - 1];
    if (Math.hypot(p[0] - px, p[1] - py) >= tol) out.push(p);
  }
  return out;
};

/* ── Budowa ── */

const fetchLabels = async (ids, withUnit) => {
  const q = `SELECT ?c ?pl ?en ?es ?mul ?u ?uen ?upl ?ues WHERE {
    VALUES ?c { ${ids.map((i) => `wd:${i}`).join(' ')} }
    OPTIONAL { ?c rdfs:label ?pl FILTER(lang(?pl) = "pl") }
    OPTIONAL { ?c rdfs:label ?en FILTER(lang(?en) = "en") }
    OPTIONAL { ?c rdfs:label ?es FILTER(lang(?es) = "es") }
    OPTIONAL { ?c rdfs:label ?mul FILTER(lang(?mul) = "mul") }
    ${withUnit ? `OPTIONAL { ?c wdt:P131 ?u . ?u rdfs:label ?uen FILTER(lang(?uen) = "en")
      OPTIONAL { ?u rdfs:label ?upl FILTER(lang(?upl) = "pl") } OPTIONAL { ?u rdfs:label ?ues FILTER(lang(?ues) = "es") } }` : ''}
  }`;
  const res = await fetch(`https://query.wikidata.org/sparql?format=json&query=${encodeURIComponent(q)}`, {
    headers: { 'User-Agent': 'static-site-build/1.0 (cities list)', Accept: 'application/sparql-results+json' },
  });
  if (!res.ok) throw new Error(`labels: ${res.status}`);
  const map = new Map();
  for (const r of (await res.json()).results.bindings) {
    const id = r.c.value.split('/').pop();
    const e = map.get(id) ?? { name: {}, units: [] };
    const mul = r.mul?.value;
    e.name = { pl: r.pl?.value ?? e.name.pl ?? mul, en: r.en?.value ?? e.name.en ?? mul, es: r.es?.value ?? e.name.es ?? mul };
    if (r.uen && /(County|Parish)$/.test(r.uen.value)) e.units.push({ pl: r.upl?.value ?? r.uen.value, en: r.uen.value, es: r.ues?.value ?? r.uen.value });
    map.set(id, e);
  }
  return map;
};

const fetchExtra = async (ids) => {
  const q = `SELECT ?c ?coord ?pop ?date WHERE { VALUES ?c { ${ids.map((i) => `wd:${i}`).join(' ')} }
    ?c wdt:P625 ?coord; p:P1082 ?s . ?s ps:P1082 ?pop . OPTIONAL { ?s pq:P585 ?date } }`;
  const res = await fetch(`https://query.wikidata.org/sparql?format=json&query=${encodeURIComponent(q)}`, {
    headers: { 'User-Agent': 'static-site-build/1.0 (cities list)', Accept: 'application/sparql-results+json' },
  });
  const best = new Map();
  for (const r of (await res.json()).results.bindings) {
    const id = r.c.value.split('/').pop();
    const date = r.date?.value ?? '0000';
    if (best.has(id) && best.get(id).date >= date) continue;
    const [lon, lat] = r.coord.value.replace(/Point\(|\)/g, '').split(' ').map(Number);
    best.set(id, { id, name: {}, lat, lon, pop: Number(r.pop.value), date });
  }
  return [...best.values()];
};

const capitalize = (s) => s.charAt(0).toUpperCase() + s.slice(1);
const round1 = (n) => Math.round(n * 10) / 10;

const result = { countries: {} };

for (const code of ['pl', 'es', 'us']) {
  const project = PROJECTIONS[code];
  let geo = read(`${code}-regions.geojson`).features;
  if (code === 'us') geo = geo.filter((f) => !['Alaska', 'Hawaii', 'Puerto Rico'].includes(f.properties.name));

  const regionName = (f) =>
    code === 'pl' ? capitalize(f.properties.nazwa) : code === 'es' ? ES_REGION_NAMES[f.properties.name] ?? f.properties.name : f.properties.name;

  /* granice: rzut → dopasowanie do szerokości WIDTH */
  const projected = geo.map((f) => ({
    name: regionName(f),
    polys: polygonsOf(f.geometry).map((poly) => poly.map((ring) => ring.map(project))),
  }));
  const all = projected.flatMap((r) => r.polys.flat(2));
  const [minX, maxX] = [Math.min(...all.map((p) => p[0])), Math.max(...all.map((p) => p[0]))];
  const [minY, maxY] = [Math.min(...all.map((p) => p[1])), Math.max(...all.map((p) => p[1]))];
  const scale = WIDTH / (maxX - minX);
  const fit = ([x, y]) => [round1((x - minX) * scale), round1((y - minY) * scale)];
  const height = Math.ceil((maxY - minY) * scale);

  const regions = projected
    .map((r) => {
      const d = r.polys
        .flatMap((poly) => poly.map((ring) => simplify(ring.map(fit), code === 'us' ? 1.6 : 2.4)))
        .filter((ring) => ring.length > 3 && ringArea(ring) > 6)
        .map((ring) => `M${ring.map(([x, y]) => `${x} ${y}`).join('L')}Z`)
        .join('');
      return { name: r.name, d };
    })
    .sort((a, b) => a.name.localeCompare(b.name, code === 'us' ? 'en' : code));

  /* miasta */
  let raw = read(`cities-${code}.json`).filter((c) => !EXCLUDE.has(c.id) && (c.date >= '2015' || KEEP_OLD.has(c.id)));
  if (EXTRA[code]) raw.push(...(await fetchExtra(EXTRA[code])));
  const labels = await fetchLabels(raw.map((c) => c.id), code === 'us');

  const cities = raw.map((c) => {
    const l = labels.get(c.id);
    const name = { pl: l?.name.pl ?? c.name.pl, en: l?.name.en ?? c.name.en, es: l?.name.es ?? c.name.es };
    name.pl ??= name.en;
    name.es ??= name.en;
    for (const k of ['pl', 'en', 'es']) name[k] = cleanName(name[k]);
    const feature = geo.find((f) => inFeature([c.lon, c.lat], f)) ?? [...geo].sort((a, b) => distToFeature([c.lon, c.lat], a) - distToFeature([c.lon, c.lat], b))[0];
    const region = REGION_FIX[c.id] ?? regionName(feature);

    let unit = c.unit?.pl ? { pl: c.unit.pl, en: c.unit.en ?? c.unit.pl, es: c.unit.es ?? c.unit.pl } : null;
    if (code === 'es' && !unit) unit = ES_SINGLE_PROVINCE[region] ?? null;
    if (code === 'us') unit = UNIT_FIX[c.id] ?? l?.units[0] ?? null;
    if (unit) unit = { ...unit, pl: capitalize(unit.pl) };
    const [x, y] = fit(project([c.lon, c.lat]));
    return { id: c.id, name, pop: c.pop, year: Number(c.date.slice(0, 4)) || null, lat: c.lat, lon: c.lon, region, unit, x, y };
  });

  cities.sort((a, b) => b.pop - a.pop);
  result.countries[code] = { width: WIDTH, height, regions, cities, inset: code === 'es' ? insetBox(fit, project) : null };
  console.log(code, `${cities.length} miast, ${regions.length} regionów, ${(JSON.stringify(regions).length / 1024).toFixed(0)} KB ścieżek`);
  console.log('  bez nazwy:', cities.filter((c) => !c.name.pl || !c.name.en).map((c) => c.id).join(' ') || '–');
  console.log('  bez jednostki:', cities.filter((c) => !c.unit).map((c) => c.name.pl).join(', ') || '–');
}

/** Ramka wokół przesuniętych Wysp Kanaryjskich. */
function insetBox(fit, project) {
  const [x1, y1] = fit(project([-18.4, 29.6]));
  const [x2, y2] = fit(project([-13.2, 27.4]));
  return { x: x1, y: y1, w: round1(x2 - x1), h: round1(y2 - y1) };
}

mkdirSync(OUT, { recursive: true });
writeFileSync(
  new URL('generated.ts', OUT),
  `/* Plik generowany przez scripts/build-locations.mjs – nie edytuj ręcznie. Dane miast: Wikidata (CC0). */\n` +
    `import type { LocationsData } from './types';\n\n` +
    `export const LOCATIONS: LocationsData = ${JSON.stringify(result)};\n`,
);
