---
# DUMMY – draft, review before publishing
title: 'INP in practice: finding and fixing slow interactions'
description: 'Interaction to Next Paint replaced FID in Core Web Vitals. Where poor scores come from and what usually fixes them.'
date: 2026-10-30
category: knowledge
translationKey: core-web-vitals-inp
faq:
  - q: "Which interaction should I test first?"
    a: "Try a common task on a phone, such as selecting a size and adding a product to the cart. Record the steps in your browser’s performance tools."
  - q: "Why can a fast-loading page feel slow?"
    a: "Scripts can keep the browser busy after the interface appears. A button can be visible well before it responds to a tap."
tags: [Core Web Vitals, Technical SEO, INP]
services: [speed, technical]
topics: [platform:wordpress, platform:nextjs]
---

Since March 2024 **INP (Interaction to Next Paint)** has been one of the three Core Web Vitals, alongside LCP and CLS. It measures how quickly a page visually responds to a click, tap or key press. A good score is **200 ms or less** for 75% of visits.

## Where poor scores come from

- heavy third-party scripts: chat widgets, heatmaps, ad tags,
- frameworks hydrating the whole page at once,
- long JavaScript tasks blocking the main thread,
- complex menus and filters re-rendering large parts of the DOM.

## How to find the culprit

1. **Search Console → Core Web Vitals** — which URL groups are affected.
2. **Field data (CrUX, RUM)** — INP comes from real visits; lab tests won't show it directly.
3. **Chrome Performance panel** — record the interaction and look for long tasks.
4. **The web-vitals library** with attribution — it points to the element and script.

## What usually helps

- delaying third-party scripts until the first interaction,
- breaking up long tasks (`scheduler.yield()` or `setTimeout`),
- partial hydration (islands in Astro, server components in Next.js),
- smaller, simpler UI components.

More in [Core Web Vitals optimization](/en/services/technical-seo/core-web-vitals).
