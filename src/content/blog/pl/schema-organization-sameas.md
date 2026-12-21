---
# DUMMY – szkic do weryfikacji przed publikacją
title: 'Schema Organization i sameAs: jak pomóc Google i AI rozpoznać Twoją firmę'
description: 'Graf encji krok po kroku: Organization, logo, kontakt, sameAs i @id. Przykład JSON-LD i najczęstsze błędy.'
date: 2026-11-28
category: knowledge
translationKey: schema-organization
faq:
  - q: "Jakie profile podać w sameAs?"
    a: "Wybierz adresy, które jednoznacznie identyfikują Twoją firmę, na przykład jej oficjalny profil na LinkedIn. Pomiń strony zbiorcze z listą firm."
  - q: "Po co firmie stały identyfikator @id?"
    a: "Dzięki niemu możesz odwoływać się do tej samej organizacji w opisach usług, produktów i artykułów w całym serwisie."
tags: [Dane strukturalne, AI]
services: [schema, ai]
topics: [business:b2b, business:personal]
---

Wyszukiwarki coraz mniej myślą słowami, a coraz bardziej **encjami** — konkretnymi firmami, osobami, miejscami. Znacznik `Organization` to Twój sposób, żeby powiedzieć: „to jest ta firma, a to jej oficjalne profile”.

## Minimalny, sensowny zestaw

```json
{
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": "https://example.com/#organization",
  "name": "Przykładowa Firma",
  "url": "https://example.com",
  "logo": "https://example.com/logo.png",
  "contactPoint": {
    "@type": "ContactPoint",
    "contactType": "customer service",
    "email": "kontakt@example.com"
  },
  "sameAs": [
    "https://www.linkedin.com/company/przykladowa-firma",
    "https://www.facebook.com/przykladowafirma"
  ]
}
```

## Po co @id

Identyfikator `@id` pozwala odwołać się do tej samej organizacji z innych miejsc: `publisher` artykułu, `provider` usługi, `brand` produktu. Zamiast pięciu niezależnych opisów powstaje jeden graf.

## Co wpisać w sameAs

Tylko profile, które **naprawdę należą do firmy** i są aktywne: LinkedIn, profile społecznościowe, wpis w Wikidata (jeśli istnieje), katalogi branżowe, rejestry. Nie dopisuj stron, które tylko o Tobie wspominają.

## Marka osobista

Dla freelancerów i ekspertów równie ważny jest `Person` — imię i nazwisko, stanowisko, `knowsAbout`, `sameAs` z profilami. Połącz go z organizacją przez `founder` albo `worksFor`.

## Najczęstsze błędy

- różna nazwa firmy w schema, stopce i wizytówce Google,
- logo w złym formacie lub za małe,
- `sameAs` z martwymi profilami,
- osobny `Organization` na każdej podstronie z innymi danymi.

Spójne encje to fundament [danych strukturalnych](/uslugi/seo-techniczne/dane-strukturalne) i widoczności w [wyszukiwarkach AI](/uslugi/pozycjonowanie/ai).
