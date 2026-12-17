---
lede: I implement schema.org structured data in JSON-LD so Google shows your pages as rich results and AI search engines understand — without guessing — who you are, what you offer and what it costs.
description: Structured data implementation (schema.org, JSON-LD) — rich results in Google, entities for AI search, audits and validation. US, Spain and Poland.
faq:
  - q: Does structured data improve Google rankings?
    a: It is not a direct ranking factor. It works indirectly — rich results (stars, prices, availability, breadcrumbs) lift click-through rates, and unambiguous facts about your business help search engines and AI models understand and cite you correctly.
  - q: Isn't a WordPress plugin enough?
    a: Plugins such as Yoast or Rank Math lay a good foundation — Organization, WebSite, Article, BreadcrumbList. What they usually miss is business-specific data — services, products with variants, locations, links between entities — and they often duplicate markup from the theme or other plugins.
  - q: Which schema types matter most today?
    a: For most businesses — Organization or LocalBusiness, WebSite, BreadcrumbList, Product with Offer (stores), Article / BlogPosting (content), Service, Person (authors), plus Event and Review where they are genuine. FAQPage and HowTo no longer produce rich results for ordinary sites in Google, but they still structure content for other systems.
  - q: Does structured data help with AI Overviews and ChatGPT?
    a: Google says AI Overviews need no special optimization — but content must be clear and consistent, and structured data makes it so. Microsoft has publicly said schema helps its models understand content. Above all, the data must match what is visible on the page.
---

## What structured data is

Structured data describes a page in a format machines read without interpretation. A person sees "SEO audit — from $900, delivered in 7 days". A bot sees text and has to guess what is the name, the price and the timeline. A `Service` entity with `name`, `offers.price` and `areaServed` removes the guesswork.

The standard is the [schema.org](https://schema.org) vocabulary, shared by Google, Bing and other search engines. I write it as **JSON-LD** — a separate script block that does not mix with your template HTML, so it is easy to generate from a CMS, test and maintain.

## Rich results in Google

The most visible effect is **rich results**: review stars, product price and availability, breadcrumbs instead of a URL, event dates, business details in the knowledge panel. A rich result takes more space and draws the eye — at the same position it can earn noticeably more clicks.

Google regularly changes which rich results it supports — HowTo results are gone and FAQ results are limited to government and health sites. So I don't add schema "just because"; I pick the types that currently change how a result looks or how a page is understood.

## Structured data and AI search

More and more searches end with an AI-generated answer — in Google's AI Overviews and AI Mode, ChatGPT, Perplexity or Copilot. The models that assemble those answers need to know **who the business is, what exactly it offers and whether the information can be trusted**:

- **Entities, not keywords.** `Organization` with `sameAs` links (Google Business Profile, LinkedIn, Wikidata, industry directories) ties your site to one unambiguous entity.
- **Facts ready to cite.** Prices, opening hours, service area, author and publish date in structured form are easier to extract and verify than the same facts buried in a paragraph.
- **Consistent signals.** When structured data, page content, your Business Profile and external profiles all say the same thing, trust grows — and so does the chance your page is the cited source.

Structured data does not replace good content, but it makes that content unambiguous — which is why it is a standard part of my [AI SEO / GEO](/en/services/seo/ai) work.

## How implementation works

1. **Audit** of existing markup — often from several plugins at once — for errors, duplicates and data that contradicts the page.
2. **Data graph design** — organization, services, products, people, locations and the links between them (`@id`).
3. **Template implementation** — markup generated automatically from your CMS or store.
4. **Validation and monitoring** — Rich Results Test, schema.org validator and Search Console enhancement reports.

## Common mistakes I fix

- **Data that contradicts the content** — ratings not shown on the page, prices that differ from the cart.
- **Duplicates** — theme, SEO plugin and store plugin each outputting a different `Product`.
- **No connections** — loose fragments instead of a graph with `@id` references.
- **Markup injected only by JavaScript** after user interaction — some bots never see it.

## Who it is for

Every site benefits, but the fastest wins are in **online stores** ([e-commerce SEO](/en/services/seo/ecommerce)), **local businesses** ([local SEO](/en/services/seo/local)) and **expert publishers**. I deliver it on its own or as part of a [technical SEO audit](/en/services/audits/technical) and ongoing [website care](/en/services/technical-seo/maintenance).
