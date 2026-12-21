---
# DUMMY – szkic do weryfikacji przed publikacją
title: 'Filtry, parametry i budżet indeksowania w dużych sklepach'
description: 'Jak nawigacja fasetowa potrafi wygenerować miliony adresów i jak to opanować: kanoniczne, noindex, robots.txt i linkowanie.'
date: 2026-09-22
category: knowledge
translationKey: faceted-navigation
faq:
  - q: "Które filtry zasługują na własny adres w Google?"
    a: "Wybierz kombinacje, których klienci faktycznie szukają i dla których sklep regularnie oferuje wybór produktów. Porównaj je z istniejącymi kategoriami."
  - q: "Jak znaleźć zbędne adresy filtrów?"
    a: "Poszukaj w logach serwera powtarzających się zestawów parametrów. Sprawdź, czy różne kolejności filtrów prowadzą do identycznej listy produktów."
tags: [E-commerce, SEO techniczne, Indeksowanie]
services: [technical, ecommerce]
topics: [business:ecommerce, platform:prestashop, platform:idosell, platform:shoper]
---

Kilka filtrów — rozmiar, kolor, marka, cena, sortowanie — i sklep z 2 000 produktów ma nagle setki tysięcy adresów. Robot Google spędza czas na kombinacjach, których nikt nie szuka, zamiast na nowych produktach.

## Jak rozpoznać problem

- w Search Console rośnie liczba stron „Odkryto — obecnie nie zindeksowano”,
- w logach serwera roboty krążą po adresach z parametrami,
- nowe produkty indeksują się tygodniami.

## Które kombinacje warto indeksować

Te, na które jest popyt: „buty do biegania damskie”, „sofa narożna szara”. Każda taka strona powinna mieć **stały, czytelny adres**, własny tytuł, nagłówek i krótki opis — to w praktyce dodatkowa kategoria.

## Co zrobić z resztą

- **sortowanie i widoki** — blokada w `robots.txt` lub brak linków crawlowalnych,
- **kombinacje wielu filtrów** — `noindex` albo linki, których robot nie podąża,
- **paginacja** — zwykłe linki do kolejnych stron, każda z kanonicznym na siebie.

Pamiętaj: `robots.txt` blokuje skanowanie, ale nie usuwa już zaindeksowanych adresów, a `noindex` działa tylko, gdy robot może stronę odwiedzić.

## Na polskich platformach

Shoper, IdoSell czy PrestaShop mają różne możliwości sterowania filtrami — czasem potrzebny jest moduł lub zmiana szablonu. Zawsze zaczynam od analizy, co platforma pozwala zrobić bez programisty.

Więcej w [audycie technicznym](/uslugi/audyt/techniczny) i [SEO e-commerce](/uslugi/pozycjonowanie/sklepow).
