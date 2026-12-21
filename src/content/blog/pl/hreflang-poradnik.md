---
# DUMMY – szkic do weryfikacji przed publikacją
title: 'Hreflang bez błędów: poradnik dla stron w kilku językach'
description: 'Kody języków i krajów, wzajemne odwołania, x-default i najczęstsze pomyłki, przez które Google pokazuje złą wersję strony.'
date: 2026-09-30
category: knowledge
translationKey: hreflang-guide
faq:
  - q: "Czy każda wersja powinna wskazywać też na siebie?"
    a: "Tak. Każda strona w zestawie powinna wskazywać na siebie i na wszystkie odpowiadające jej wersje językowe."
  - q: "Co zrobić, gdy wpis nie ma tłumaczenia?"
    a: "Pomiń brakującą wersję w zestawie. Gdy opublikujesz tłumaczenie, dodaj wzajemne odwołania na wszystkich powiązanych stronach."
tags: [SEO międzynarodowe, Hreflang, SEO techniczne]
services: [international, technical]
topics: [country:es, country:us, country:pl]
---

Atrybut `hreflang` mówi wyszukiwarce: „ta strona ma odpowiedniki w innych językach lub dla innych krajów”. Działa, gdy jest kompletny — i psuje się po cichu, gdy nie jest.

## Zasady podstawowe

1. **Każda wersja wskazuje wszystkie wersje**, łącznie z sobą.
2. **Odwołania muszą być wzajemne** — jeśli PL wskazuje ES, ES musi wskazywać PL.
3. Kody: język w ISO 639-1 (`pl`, `es`, `en`), opcjonalnie kraj w ISO 3166-1 (`en-US`, `es-ES`). `en-UK` jest błędem — poprawnie `en-GB`.
4. `x-default` dla strony wyboru języka lub wersji domyślnej.

## Gdzie umieścić

- w `<head>` każdej strony,
- w mapie witryny (wygodne przy dużych serwisach),
- w nagłówkach HTTP (dla PDF-ów).

Wybierz jedną metodę i trzymaj się jej.

## Najczęstsze błędy

- hreflang wskazuje adres z przekierowaniem albo `noindex`,
- kanoniczny wskazuje inną wersję językową niż hreflang,
- brak odpowiednika dla części stron (np. blog tylko po polsku),
- automatyczne przekierowania po IP, przez które robot widzi tylko jedną wersję.

## Język a kraj

Hiszpański dla Hiszpanii i dla Meksyku to często inne słownictwo, ceny i waluta. Jeśli treść jest naprawdę inna — używaj kodów krajów. Jeśli to ta sama strona — wystarczy sam język.

Pomagam w [SEO międzynarodowym](/uslugi/pozycjonowanie/miedzynarodowe) — m.in. na rynkach [Hiszpanii](/specjalizacje/lokalizacje/hiszpania) i [USA](/specjalizacje/lokalizacje/usa).
