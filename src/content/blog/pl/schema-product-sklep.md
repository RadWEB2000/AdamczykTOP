---
# DUMMY – szkic do weryfikacji przed publikacją
title: 'Schema Product w sklepie internetowym: cena, dostępność i warianty bez błędów'
description: 'Jak wdrożyć Product i Offer, żeby Google pokazywał cenę i dostępność, a Merchant Center nie zgłaszał niezgodności.'
date: 2026-11-18
category: knowledge
translationKey: schema-product
faq:
  - q: "Dlaczego cena w kodzie różni się od ceny na stronie?"
    a: "Sprawdź wybrany wariant, walutę i daty promocji. Zobacz też, czy pamięć podręczna nie przechowuje starszej wersji danych."
  - q: "Co sprawdzić po zmianie dostępności produktu?"
    a: "Porównaj stan widoczny na karcie produktu z informacją w Offer oraz w pliku produktowym. Sprawdź każdy wariant osobno."
tags: [E-commerce, Dane strukturalne]
services: [schema, ecommerce]
topics: [business:ecommerce, platform:woocommerce, platform:shopify, platform:prestashop]
---

W e-commerce dane strukturalne mają najbardziej wymierny efekt: cena, dostępność i oceny widoczne w wyniku wyszukiwania przyciągają kliknięcia osób gotowych do zakupu.

## Co musi się znaleźć

- `name`, `image`, `description`,
- `sku` i/lub `gtin` — szczególnie ważne przy porównywarkach,
- `brand`,
- `offers` z `price`, `priceCurrency`, `availability` i `url`,
- `aggregateRating` i `review` — **tylko jeśli opinie są widoczne na stronie**.

## Warianty produktów

Jeśli produkt ma rozmiary czy kolory, Google obsługuje `ProductGroup` z `hasVariant` i `variesBy`. To porządkuje sytuację, w której każdy wariant ma własny adres albo parametr w URL.

## Najczęstsze problemy

1. **Cena w schema inna niż na stronie** — np. cena netto w danych, brutto w treści, albo stara cena z cache.
2. **Dostępność nieaktualna** — produkt wyprzedany, a w danych `InStock`.
3. **Trzy różne Product na stronie** — motyw, wtyczka SEO i wtyczka opinii generują własne bloki.
4. **Brak waluty** albo zły format ceny (przecinek zamiast kropki).

## Platformy

WooCommerce i Shopify generują podstawowe dane od razu, PrestaShop i polskie platformy (Shoper, IdoSell) — różnie, zależnie od szablonu i modułów. W każdym przypadku warto zrobić test kilku typowych kart produktu: zwykłej, z wariantami, wyprzedanej i w promocji.

## Jak sprawdzić

Rich Results Test dla pojedynczych stron, raport „Fragmenty produktów” w Search Console dla całości, a w Merchant Center — diagnostyka niezgodności cen. Więcej o całości w [SEO e-commerce](/uslugi/pozycjonowanie/sklepow) i [danych strukturalnych](/uslugi/seo-techniczne/dane-strukturalne).
