# Mapa serwisu i taksonomia oferty (szkic v1)

Na podstawie arkusza oferty (2 tabele: pełna ~71 pozycji, skrócona 7×5 z opisami) oraz CLAUDE.md.

---

## 1. Problemy w arkuszu oferty

| Problem | Gdzie | Propozycja |
|---|---|---|
| Literówka „Link bulding” | tabela 1 | „Link building” |
| Kategoria „Kampanie” brzmi jak Google Ads | obie | „Pozycjonowanie” / „Strategie SEO” |
| Kategoria „Programowanie” kłóci się z zasadą „nie robię stron” | obie | „SEO techniczne” + „Utrzymanie i rozwój” |
| AI w 3 miejscach: Pozycjonowanie AI, AI Overviews, Optymalizacje AI | Kampanie / Optymalizacje | jedna usługa-hub **AI SEO (GEO)** |
| Lokalne SEO rozbite na 4 pozycje: Pozycjonowanie lokalne, Google Moja Firma, Audyt GMF, Wizytówki NAP | Kampanie / Audyty / Link building | jedna usługa-hub **SEO lokalne** |
| „Google Moja Firma” to stara nazwa | — | **Profil Firmy w Google** (EN: Google Business Profile, ES: Perfil de Empresa de Google) |
| Dublujące się pozycje: Poprawki techniczne / Optymalizacja techniczna; Copywriting SEO / Tworzenie treści; Optymalizacja kart produktowych / Opisy produktów i kategorii | — | scalić |
| Core Web Vitals w „Programowaniu”, a Optymalizacja CSS / grafik / Refaktoryzacja w „Optymalizacjach” | — | wszystko pod **Wydajność i Core Web Vitals** |
| Kolumna CMS miesza CMS, platformy e-commerce i headless; „Headless CMS” to kategoria, nie produkt | — | osobna oś **Platformy i technologie** (patrz pkt 3) |
| Brak technologii z briefu: Astro, Laravel, Next.js, HTML | — | dodać |
| **Brak Shopify**, który jest kluczowy dla USA (też BigCommerce, Magento) | — | dodać Shopify (minimum) |
| Shoper, IdoSell, RedCart, ShopGold działają tylko w Polsce | — | tylko w wersji PL |
| Long tail, SXO i SEO front-end to metody, a nie usługi do sprzedania | — | sekcje w usługach albo artykuły na blogu |
| Brak branż i typów biznesu, a brief kładzie na nie nacisk | — | do uzupełnienia (pkt 4) |
| Brak modeli współpracy: abonament, projekt, konsultacja godzinowa | — | potrzebne do kalkulatora i oferty |
| Tabela 1 ma zielony nagłówek | — | tylko arkusz, ale zielony nie może trafić do brandu |

Plus: **Audyt dostępności** to mocny wyróżnik. W UE od 28.06.2025 obowiązuje European Accessibility Act (PL, ES), w USA jest ADA.

---

## 2. Nowa taksonomia usług (5 hubów)

Nie każda z ~71 pozycji powinna mieć własny URL, bo inaczej powstaną cienkie strony. Podział:
- ★ osobna podstrona usługi,
- pozostałe pozycje to sekcje lub FAQ na stronie huba.

### A. Audyty i analizy
- ★ Audyt SEO (kompleksowy)
- ★ Audyt techniczny: logi serwera, crawl budget, indeksacja
- ★ Analiza konkurencji i keyword research
- ★ Audyt linków: analiza linkowania zewnętrznego, toksyczne linki
- ★ Audyt treści i E-E-A-T
- ★ Audyt dostępności (EAA / ADA / WCAG)
- ★ Kary i filtry Google: diagnoza i wyjście
- Audyt UI/UX, analiza ścieżki zakupowej (SXO), heatmapy → sekcje
- ★ Konsultacje SEO (godzinowe / mentoring)

### B. Pozycjonowanie (strategie)
- ★ SEO e-commerce
- ★ SEO lokalne (+ Profil Firmy w Google, NAP, katalogi)
- ★ SEO międzynarodowe (hreflang, wersje językowe; mocny argument, bo Ty sam działasz na 3 rynkach)
- ★ AI SEO / GEO (AI Overviews, ChatGPT, Perplexity, optymalizacja pod LLM)
- Pozycjonowanie Bing, long tail, monitoring widoczności → sekcje

### C. SEO techniczne, utrzymanie i rozwój
- ★ Migracje stron (bez utraty ruchu)
- ★ Wydajność i Core Web Vitals (CSS, grafiki, refaktoryzacja kodu)
- ★ Dane strukturalne (schema)
- ★ Architektura informacji i indeksacja (URL-e, linkowanie wewnętrzne)
- ★ Opieka i rozwój strony pod SEO (administracja, aktualizacje WP, SSL, rozbudowa)
- ★ Analityka i zgody (GA4, GTM, CMP, Consent Mode, Clarity / Hotjar)
- Integracje z usługami / deweloperskie → sekcja

### D. Content marketing
- ★ Strategia treści i topical authority (content plan)
- ★ Copywriting SEO / tworzenie treści
- ★ Opisy produktów i kategorii
- ★ Recykling (odświeżanie) treści

### E. Link building
- ★ Artykuły sponsorowane (powiązane z kalkulatorem: budżet + 15%)
- Odzyskiwanie linków, link baiting, usuwanie toksycznych → sekcje

Daje to **~25 podstron usług na język**. Te same 5 hubów to wartości filtra „Co było robione” w case studies.

---

## 3. Oś „Platformy i technologie” (strony „SEO dla X”)

| Grupa | PL | EN | ES |
|---|---|---|---|
| CMS: WordPress, Webflow | ✓ | ✓ | ✓ |
| E-commerce globalne: WooCommerce, PrestaShop, **Shopify** | ✓ | ✓ | ✓ (PrestaShop mocny w ES) |
| E-commerce PL: Shoper, IdoSell, RedCart, ShopGold | ✓ | — | — |
| Headless: Strapi, Sanity, Payload | ✓ | ✓ | ✓ |
| Frameworki: Astro, Next.js, Laravel, HTML / statyczne | ✓ | ✓ | ✓ |

„Headless CMS” to strona-hub dla Strapi, Sanity i Payload.

---

## 4. Osie do uzupełnienia (brak danych w arkuszu)

- **Typy biznesu:** e-commerce, firmy usługowe / lokalne, B2B / SaaS, marka osobista (spójne z filtrem case studies)
- **Branże:** do wybrania na podstawie Twoich case studies (na start 5–8)
- **Lokalizacje:**
  - PL: miasta
  - ES: miasta / regiony (Madrid, Barcelona, Valencia…)
  - USA: stany / miasta

  Każda lokalizacja tylko w języku swojego rynku.

---

## 5. Struktura URL: drzewo, maks. 3 poziomy

Zasada: `/sekcja/kategoria/strona`. Hub każdego poziomu to osobna strona, która linkuje w dół, a dzieci linkują w górę i do rodzeństwa. Okruszki (breadcrumbs) generujemy z danych, nie z adresu, więc miasto może mieć w okruszkach kraj, choć nie ma go w URL.

| Sekcja | PL | EN | ES |
|---|---|---|---|
| Oferta (hub) | `/oferta` | `/en/services` | `/es/servicios` |
| Kategoria usług | `/oferta/audyt` | `/en/services/audits` | `/es/servicios/auditorias` |
| Usługa | `/oferta/audyt/techniczny` | `/en/services/audits/technical` | `/es/servicios/auditorias/tecnica` |
| Specjalizacje (hub) | `/specjalizacje` | `/en/expertise` | `/es/especialidades` |
| Branża | `/specjalizacje/branze/medycyna` | `/en/expertise/industries/healthcare` | `/es/especialidades/sectores/salud` |
| Typ biznesu | `/specjalizacje/typy-biznesu/e-commerce` | `/en/expertise/business-types/ecommerce` | `/es/especialidades/tipos-de-negocio/tiendas-online` |
| Państwo | `/specjalizacje/lokalizacje/hiszpania` | `/en/expertise/locations/spain` | `/es/especialidades/ubicaciones/espana` |
| Miasto | `/specjalizacje/lokalizacje/warszawa` | `/en/expertise/locations/new-york` | `/es/especialidades/ubicaciones/madrid` |
| Technologia | `/specjalizacje/technologie/wordpress` | `/en/expertise/technologies/wordpress` | `/es/especialidades/tecnologias/wordpress` |
| Case studies | `/case-studies/[slug]` | `/en/case-studies/[slug]` | `/es/casos-de-exito/[slug]` |
| Kalkulatory | `/kalkulator`, `/kalkulator/seo`, `/kalkulator/link-building` | `/en/calculator/…` | `/es/calculadora/…` |
| Blog | `/blog`, `/blog/wiedza`, `/blog/wiedza/[slug]` | `/en/blog/knowledge/[slug]` | `/es/blog/conocimiento/[slug]` |
| Statyczne | `/o-mnie`, `/kontakt`, `/polityka-prywatnosci` | `/en/about`, `/en/contact`, `/en/privacy-policy` | `/es/sobre-mi`, `/es/contacto`, `/es/politica-de-privacidad` |

Uwaga: wpis bloga ma kategorię w adresie, więc zmiana kategorii zmienia URL (trzeba wtedy dodać przekierowanie 301).

Każdy wpis (usługa, specjalizacja, case study, artykuł) ma pole `translationKey`. Przełącznik języka i `hreflang` szukają odpowiednika po tym kluczu.

---

## 6. Nawigacja (desktop od 1280 px)

`Start` · `O mnie` · `Usługi ▾` · `Specjalizacje ▾` · `Case studies` · `Kalkulator ▾` · `Blog ▾` · `PL/EN/ES` · **[Porozmawiajmy]**

- Pozycje z ▾ to linki do huba; strzałka obok rozwija panel (hover na desktopie, klik i klawiatura wszędzie).
- **Usługi:** 5 kolumn kategorii z opisami z arkusza oferty.
- **Specjalizacje:** Branże + typy biznesu · Lokalizacje (3 państwa z flagami + 8 miast) · Platformy i technologie (8 najważniejszych). Pełne listy są na stronach hubów, a w menu jest link „Wszystkie…”.
  - Miasta: tylko rynek danego języka (PL: polskie, ES: hiszpańskie, EN: amerykańskie). Listy branż i miast są przykładowe, do podmiany.
- **Kalkulator:** kalkulator SEO i kalkulator link buildingu.
- **Blog:** Wiedza (poradniki, analizy) · Newsy (Google, AI, branża) · Aktualności (projekty, wystąpienia, YouTube).
