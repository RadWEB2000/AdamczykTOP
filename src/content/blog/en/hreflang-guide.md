---
# DUMMY – draft, review before publishing
title: 'Hreflang without mistakes: a guide for multilingual sites'
description: 'Language and region codes, return links, x-default and the common errors that make Google show the wrong version.'
date: 2026-09-30
category: knowledge
translationKey: hreflang-guide
faq:
  - q: "Should each page link to itself in hreflang?"
    a: "Yes. Each version should reference itself and all equivalent translations."
  - q: "What if a page has no translation yet?"
    a: "Leave that language out of the set. Once the translation is live, add reciprocal references on all versions."
tags: [International SEO, Hreflang, Technical SEO]
services: [international, technical]
topics: [country:es, country:us, country:pl]
---

The `hreflang` attribute tells search engines that a page has equivalents in other languages or for other countries. It works when it is complete — and breaks silently when it isn't.

## The basics

1. **Every version lists every version**, including itself.
2. **Links must be reciprocal** — if EN points to ES, ES must point to EN.
3. Codes: language in ISO 639-1 (`en`, `es`, `pl`), optional region in ISO 3166-1 (`en-US`, `es-ES`). `en-UK` is wrong — use `en-GB`.
4. `x-default` for a language selector or the default version.

## Where to put it

In the `<head>`, in the XML sitemap, or in HTTP headers (for PDFs). Pick one method and stick to it.

## Common mistakes

- hreflang pointing to redirected or `noindex` URLs,
- canonical pointing to a different language than hreflang,
- missing equivalents for part of the site,
- automatic IP-based redirects that hide versions from crawlers.

I help with [international SEO](/en/services/seo/international) in the [US](/en/expertise/locations/usa), [Spain](/en/expertise/locations/spain) and [Poland](/en/expertise/locations/poland).
