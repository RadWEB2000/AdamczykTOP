---
# DUMMY – szkic do weryfikacji przed publikacją
title: 'Migracja strony bez utraty ruchu: plan w 4 etapach'
description: 'Zmiana domeny, platformy albo struktury adresów. Co przygotować przed startem, jak zrobić mapę przekierowań i co sprawdzać po wdrożeniu.'
date: 2026-10-14
category: knowledge
translationKey: site-migration
faq:
  - q: "Skąd wziąć listę adresów przed migracją?"
    a: "Połącz mapę witryny z listą stron z Search Console, analityki i skanowania serwisu. Uwzględnij też starsze adresy, do których prowadzą linki z innych stron."
  - q: "Co przetestować tuż po starcie?"
    a: "Przejdź ze starych adresów najważniejszych ofert na nowe. Sprawdź, gdzie kończą się przekierowania i czy docelowe strony są dostępne dla robotów."
tags: [Migracja strony, SEO techniczne, Indeksowanie]
services: [migration, technical]
topics: [platform:wordpress, platform:shopify, platform:astro]
---

Migracja to moment, w którym najłatwiej stracić lata pracy nad SEO. Dobra wiadomość: większości spadków da się uniknąć dobrym planem.

## Etap 1: inwentaryzacja

Zbierz **wszystkie** adresy, które mają znaczenie: z crawla, z sitemap, z Search Console (strony z wyświetleniami), z analityki i z narzędzi do linków. Strona, która ma linki zewnętrzne, a nie trafi do mapy przekierowań, to zmarnowany kapitał.

## Etap 2: mapa przekierowań

- przekierowania **301 jeden do jednego**, do najbliższego odpowiednika,
- bez łańcuchów (A → B → C),
- bez masowego kierowania na stronę główną,
- obsługa parametrów, wielkości liter i ukośników na końcu adresu.

## Etap 3: test na środowisku testowym

Crawl nowej wersji: tagi `title`, nagłówki, kanoniczne, `hreflang`, dane strukturalne, linkowanie wewnętrzne, `robots.txt` i `noindex` (najczęstszy błąd — zostawiony blokujący tag ze środowiska testowego).

## Etap 4: start i monitoring

- sprawdź przekierowania z listy automatycznie,
- wyślij nowe mapy witryny,
- przy zmianie domeny użyj narzędzia „Zmiana adresu” w Search Console,
- przez 4–8 tygodni obserwuj indeksację, błędy 404 i ruch na poziomie grup stron.

## Ile trwa przejściowy spadek

Przy dobrze zrobionej migracji wahania zwykle mijają w ciągu kilku tygodni. Dłuższy spadek to sygnał, że coś zostało pominięte — najczęściej przekierowania lub zmiana treści na kluczowych stronach.

Pomagam przy [migracjach stron](/uslugi/seo-techniczne/migracje) od planu po monitoring.
