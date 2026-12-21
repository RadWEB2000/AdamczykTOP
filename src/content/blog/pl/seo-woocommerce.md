---
# DUMMY – szkic do weryfikacji przed publikacją
title: 'SEO WooCommerce: 9 ustawień, które sprawdzam w każdym sklepie'
description: 'Struktura kategorii, adresy produktów, duplikaty z tagów, warianty, prędkość i dane strukturalne w WooCommerce.'
date: 2026-08-12
category: knowledge
translationKey: seo-woocommerce
faq:
  - q: "Czy indeksować wszystkie tagi produktów?"
    a: "Przejrzyj, które tagi pomagają znaleźć produkty inaczej niż kategorie. Oceń szczególnie te, które powielają istniejące listy."
  - q: "Czy każdy kolor produktu potrzebuje osobnej strony?"
    a: "Zwykle wystarczy wybór wariantu na karcie produktu. Osobną stronę rozważ, gdy klienci szukają konkretnego koloru i masz dla nich odrębną ofertę."
tags: [E-commerce, WooCommerce, WordPress]
services: [ecommerce, technical, speed]
topics: [platform:woocommerce, platform:wordpress, business:ecommerce]
---

WooCommerce daje dużą swobodę — i równie dużo okazji do błędów. Oto lista, od której zaczynam audyt sklepu.

## 1. Struktura adresów

Ustaw prosty schemat: `/sklep/kategoria/` i `/produkt/nazwa/`. Unikaj zmian po starcie — każda zmiana to migracja.

## 2. Tagi produktów

Tagi tworzą setki cienkich stron. Jeśli nie są celowo rozbudowane, ustaw je jako `noindex`.

## 3. Kategorie jako strony docelowe

Kategoria to często najważniejsza strona sprzedażowa. Potrzebuje opisu, sensownego tytułu i linków z menu.

## 4. Warianty

Domyślnie warianty żyją na jednej stronie produktu — zwykle tak jest dobrze. Osobne strony dla wariantów mają sens tylko przy osobnym popycie.

## 5. Strony koszyka, konta i zamówienia

Powinny mieć `noindex` i nie trafiać do mapy witryny.

## 6. Prędkość

Najczęstsze hamulce: ciężki motyw, page builder, kilkanaście wtyczek ładujących skrypty na każdej stronie, brak cache obiektowego.

## 7. Dane strukturalne

WooCommerce generuje `Product`, wtyczki SEO dokładają swoje. Sprawdź, czy nie ma duplikatów i czy cena się zgadza.

## 8. Wyszukiwarka wewnętrzna

Adresy `?s=` nie powinny być indeksowane.

## 9. Produkty niedostępne

Nie usuwaj od razu. Jeśli wrócą — zostaw stronę. Jeśli nie — przekieruj 301 do najbliższego odpowiednika lub kategorii.

Więcej o [SEO dla WooCommerce](/specjalizacje/technologie/woocommerce) i [SEO e-commerce](/uslugi/pozycjonowanie/sklepow).
