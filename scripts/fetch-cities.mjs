/**
 * Pobiera miasta z Wikidata (nazwy PL/EN/ES, współrzędne, populacja, jednostka 2. rzędu)
 * do scripts/.cache/cities-<kraj>.json. Uruchamiane ręcznie: `node scripts/fetch-cities.mjs`.
 * Dalej: `node scripts/build-locations.mjs` (mapy + plik danych dla strony).
 */
import { writeFileSync, mkdirSync } from 'node:fs';

const CACHE = new URL('./.cache/', import.meta.url);
mkdirSync(CACHE, { recursive: true });

/** Minimalna populacja miasta, żeby trafiło na listę (strona miasta w każdym języku). */
const COUNTRIES = {
  pl: { qid: 'Q36', min: 40000, cls: 'Q515', second: ['Q247073'] }, // powiat
  es: { qid: 'Q29', min: 100000, cls: 'Q2074737', second: ['Q162620'] }, // provincia
  us: { qid: 'Q30', min: 300000, cls: 'Q515', second: ['Q47168', 'Q13410400', 'Q13414760', 'Q13414761'] }, // county
};

const query = ({ qid, min, cls, second }) => `
SELECT ?city ?pl ?en ?es ?coord ?pop ?popDate ?unit ?unitPl ?unitEn ?unitEs WHERE {
  ?city wdt:P17 wd:${qid}; wdt:P31/wdt:P279* wd:${cls}; wdt:P625 ?coord;
        p:P1082 ?ps . ?ps ps:P1082 ?pop . OPTIONAL { ?ps pq:P585 ?popDate }
  FILTER(?pop >= ${min})
  FILTER NOT EXISTS { ?city wdt:P576 [] }
  OPTIONAL { ?city rdfs:label ?pl FILTER(lang(?pl) = "pl") }
  OPTIONAL { ?city rdfs:label ?en FILTER(lang(?en) = "en") }
  OPTIONAL { ?city rdfs:label ?es FILTER(lang(?es) = "es") }
  OPTIONAL {
    ?city wdt:P131* ?unit . VALUES ?unitType { ${second.map((q) => `wd:${q}`).join(' ')} } ?unit wdt:P31 ?unitType .
    OPTIONAL { ?unit rdfs:label ?unitPl FILTER(lang(?unitPl) = "pl") }
    OPTIONAL { ?unit rdfs:label ?unitEn FILTER(lang(?unitEn) = "en") }
    OPTIONAL { ?unit rdfs:label ?unitEs FILTER(lang(?unitEs) = "es") }
  }
}`;

for (const [code, cfg] of Object.entries(COUNTRIES)) {
  const url = `https://query.wikidata.org/sparql?format=json&query=${encodeURIComponent(query(cfg))}`;
  const res = await fetch(url, { headers: { 'User-Agent': 'static-site-build/1.0 (cities list)', Accept: 'application/sparql-results+json' } });
  if (!res.ok) throw new Error(`${code}: ${res.status} ${await res.text()}`);
  const rows = (await res.json()).results.bindings;

  /* wiersz na każdą wartość populacji – zostaje najnowsza */
  const byId = new Map();
  for (const r of rows) {
    const id = r.city.value.split('/').pop();
    const date = r.popDate?.value ?? '0000';
    const prev = byId.get(id);
    const [lon, lat] = r.coord.value.replace(/Point\(|\)/g, '').split(' ').map(Number);
    const entry = {
      id,
      name: { pl: r.pl?.value, en: r.en?.value, es: r.es?.value },
      lat,
      lon,
      pop: Number(r.pop.value),
      date,
      unit: r.unit ? { id: r.unit.value.split('/').pop(), pl: r.unitPl?.value, en: r.unitEn?.value, es: r.unitEs?.value } : prev?.unit,
    };
    if (!prev || date > prev.date || (date === prev.date && entry.pop > prev.pop)) byId.set(id, { ...entry, unit: entry.unit ?? prev?.unit });
    else if (!prev.unit && entry.unit) prev.unit = entry.unit;
  }

  const cities = [...byId.values()].filter((c) => c.pop >= cfg.min).sort((a, b) => b.pop - a.pop);
  writeFileSync(new URL(`cities-${code}.json`, CACHE), JSON.stringify(cities, null, 1));
  console.log(code, cities.length, cities.slice(0, 5).map((c) => `${c.name.pl}/${c.pop}/${c.unit?.pl ?? '-'}`).join(', '));
}
