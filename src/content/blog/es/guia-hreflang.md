---
# DUMMY – borrador, revisar antes de publicar
title: 'Hreflang sin errores: guía para webs multilingües'
description: 'Códigos de idioma y país, enlaces recíprocos, x-default y los errores que hacen que Google muestre la versión equivocada.'
date: 2026-09-30
category: knowledge
translationKey: hreflang-guide
faq:
  - q: "¿Cada versión debe incluir su propia URL en hreflang?"
    a: "Sí. Cada página debe hacer referencia a sí misma y a todas sus traducciones equivalentes."
  - q: "¿Qué hago si falta una traducción?"
    a: "Omite ese idioma hasta que publiques la traducción. Después añade las referencias recíprocas en todas las versiones."
tags: [SEO internacional, Hreflang, SEO técnico]
services: [international, technical]
topics: [country:es, country:us, country:pl]
---

El atributo `hreflang` indica a los buscadores que una página tiene equivalentes en otros idiomas o para otros países. Funciona si está completo; si no, falla en silencio.

## Lo básico

1. **Cada versión enlaza a todas**, incluida ella misma.
2. **Los enlaces deben ser recíprocos.**
3. Códigos: idioma ISO 639-1 (`es`, `en`, `pl`) y, opcionalmente, país ISO 3166-1 (`es-ES`, `es-MX`).
4. `x-default` para el selector de idioma o la versión por defecto.

## Errores habituales

- hreflang hacia URLs redirigidas o con `noindex`,
- canonical hacia otro idioma,
- versiones sin equivalente,
- redirecciones automáticas por IP.

## Idioma y país

El español de España y el de México difieren en vocabulario, precios y moneda. Si el contenido es distinto, usa códigos de país.

Te ayudo con el [SEO internacional](/es/servicios/posicionamiento/internacional).
