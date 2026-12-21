---
# DUMMY – szkic do weryfikacji przed publikacją
title: 'INP w praktyce: jak znaleźć i naprawić wolne interakcje'
description: 'Interaction to Next Paint zastąpił FID w Core Web Vitals. Skąd biorą się słabe wyniki i co zwykle pomaga.'
date: 2026-10-30
category: knowledge
translationKey: core-web-vitals-inp
faq:
  - q: "Którą interakcję sprawdzić najpierw?"
    a: "Powtórz na telefonie typowe zadanie klienta, na przykład wybór rozmiaru i dodanie produktu do koszyka. Nagraj przebieg w narzędziach deweloperskich."
  - q: "Dlaczego szybkie ładowanie strony nie wystarcza?"
    a: "Po załadowaniu strony skrypty mogą nadal zajmować przeglądarkę. Użytkownik widzi już przycisk, ale musi czekać na reakcję po kliknięciu."
tags: [Core Web Vitals, SEO techniczne, INP]
services: [speed, technical]
topics: [platform:wordpress, platform:nextjs]
---

Od marca 2024 roku **INP (Interaction to Next Paint)** jest jednym z trzech wskaźników Core Web Vitals, obok LCP i CLS. Mierzy, jak szybko strona reaguje wizualnie na kliknięcie, dotknięcie czy naciśnięcie klawisza. Dobry wynik to **do 200 ms** dla 75% wizyt.

## Skąd biorą się złe wyniki

- ciężkie skrypty zewnętrzne: czaty, mapy cieplne, tagi reklamowe,
- duże frameworki hydratujące całą stronę naraz,
- długie zadania JavaScript blokujące główny wątek,
- rozbudowane menu i filtry przeliczające cały DOM.

## Jak znaleźć winowajcę

1. **Search Console → Podstawowe wskaźniki internetowe** — które grupy adresów mają problem.
2. **Dane terenowe (CrUX, RUM)** — INP to metryka z prawdziwych wizyt, test laboratoryjny jej nie pokaże wprost.
3. **Panel Performance w Chrome** — nagraj interakcję i szukaj długich zadań.
4. **Biblioteka web-vitals** z atrybucją — wskaże element i skrypt.

## Co zwykle pomaga

- opóźnienie ładowania skryptów zewnętrznych do pierwszej interakcji,
- dzielenie długich zadań (`scheduler.yield()` lub `setTimeout`),
- częściowa hydratacja (wyspy w Astro, komponenty serwerowe w Next.js),
- mniejsze, prostsze komponenty interfejsu.

## Na WordPressie

Najczęściej winne są page buildery i wtyczki ładujące skrypty na każdej podstronie. Porządek we wtyczkach daje często więcej niż kolejna wtyczka „przyspieszająca”.

Szczegóły w usłudze [Core Web Vitals](/uslugi/seo-techniczne/core-web-vitals).
