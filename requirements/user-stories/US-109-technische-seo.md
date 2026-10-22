---
id: "US-109"
title: "Technische SEO onderhouden en controleren"
status: "accepted"
implements_fr:
  - "FR-SEO-002"
  - "FR-SEO-003"
  - "FR-SEO-004"
  - "FR-SEO-005"
  - "FR-SEO-009"
  - "FR-SEO-013"
  - "FR-SEO-014"
focus_track: "quality"
---

# US-109: Technische SEO onderhouden en controleren

Als eigenaar wil ik dat de technische SEO automatisch wordt gegenereerd en gecontroleerd, zodat nieuwe inhoud goed uitleesbaar blijft en fouten tijdig zichtbaar worden.

## Acceptatiecriteria

- De initiële productie-HTML bevat de juiste routespecifieke inhoud en metadata zonder JavaScript-uitvoering.
- De sitemap, canonicals en robots.txt zijn consistent en actueel; datum- en gastparameters leveren geen extra voorkeurs-URL’s.
- Directe geldige routes geven HTTP 200, onbekende routes 404.
- JSON-LD bevat alleen verifieerbare zichtbare feiten; tests, schema-validatie en mobiele meetresultaten zijn vastgelegd.
- Een Search Console-handleiding is beschikbaar; externe accountacties worden apart geautoriseerd en gerapporteerd.

## Gerelateerde requirements

[SEO-optimalisatie](../19-seo-optimalisatie.md); NFR-SEO-001–003.

## Implementatiestatus

- [x] Code geïmplementeerd en lokaal geverifieerd — 22 oktober 2026.
- [ ] Externe validatie en controle na publicatie; Search Console en productievelddata staan open.

## Implementatiebewijs

Zie [SEO-requirement en verificatie](../19-seo-optimalisatie.md#implementatie-en-bewijs--22-oktober-2026), [beheerhandleiding](../seo-beheer.md) en [mobiel meetrapport](../../reports/seo/mobile-summary.md). Lokaal zijn statische HTML, metadata, schema, HTTP-statuscodes en clientnavigatie gecontroleerd. De volledige acceptatie blijft open voor productie-/externe controles; de status wordt daarom nog niet als volledig afgerond gemarkeerd.
