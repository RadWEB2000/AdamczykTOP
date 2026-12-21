---
# DUMMY – szkic do weryfikacji przed publikacją
title: 'SEO w Astro, Next.js i headless CMS: o czym programiści zapominają'
description: 'Renderowanie, meta tagi, mapy witryny, przekierowania, hreflang i dane strukturalne w nowoczesnych frameworkach.'
date: 2026-11-12
category: knowledge
translationKey: seo-headless
faq:
  - q: "Jak sprawdzić, co zwraca serwer przed uruchomieniem JavaScriptu?"
    a: "Otwórz źródło dokumentu i wyszukaj fragment treści, tytuł oraz adres kanoniczny. Porównaj je z tym, co widzisz po załadowaniu aplikacji."
  - q: "Co przetestować po zmianie adresu w CMS-ie?"
    a: "Wejdź na stary adres, sprawdź przekierowanie i porównaj nowy adres z linkami wewnętrznymi, mapą witryny i znacznikiem canonical."
tags: [SEO techniczne, Astro, Core Web Vitals]
services: [technical, speed, schema]
topics: [platform:astro, platform:nextjs, platform:strapi, platform:sanity, platform:payload, business:b2b]
---

Nowoczesne frameworki dają świetną wydajność — pod warunkiem, że SEO jest zaplanowane od początku, a nie dopisywane przed startem.

## Renderowanie

Treść ważna dla SEO powinna być w HTML zwracanym przez serwer: generacja statyczna (SSG) albo renderowanie po stronie serwera (SSR). Treść ładowana dopiero w przeglądarce bywa indeksowana później lub wcale.

## Meta i kanoniczne

Każdy szablon potrzebuje: unikalnego `title`, `meta description`, kanonicznego adresu zgodnego z polityką ukośników na końcu, tagów Open Graph.

## Mapa witryny i robots

Generowana automatycznie z treści CMS, bez stron prywatnych i przekierowań. Pamiętaj o osobnych środowiskach — podgląd nie może być indeksowany.

## Przekierowania

W architekturze headless redaktor zmienia slug w CMS — a stary adres musi przekierować. Warto mieć w CMS kolekcję przekierowań obsługiwaną przez serwer lub hosting.

## Wielojęzyczność

Routing i18n w Astro i Next.js ułatwia sprawę, ale hreflang i powiązania tłumaczeń trzeba zaprojektować w modelu treści.

## Dane strukturalne

Generuj JSON-LD z tych samych pól, które wyświetlasz. W headless to proste — i daje spójność na całej stronie.

## Prędkość

Astro domyślnie wysyła minimum JavaScriptu, Next.js wymaga więcej uwagi przy komponentach klienckich. W obu: optymalizacja obrazów i fontów.

Zobacz [SEO Astro](/specjalizacje/technologie/astro) i [SEO Next.js](/specjalizacje/technologie/nextjs).
