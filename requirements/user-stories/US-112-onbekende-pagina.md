---
id: "US-112"
title: "Een onbekende pagina herkennen"
status: "implemented"
implements_fr:
  - "FR-009"
focus_track: "quality"
---

# US-112: Een onbekende pagina herkennen

Als bezoeker wil ik een begrijpelijke melding bij een onbekend websitepad, zodat ik weet dat de pagina niet bestaat en via de navigatie verder kan.

## Acceptatiecriteria

- Een onbekend clientroutepad toont de Nederlandse hoofdheading “Pagina niet gevonden”.
- De gedeelde navigatie en footer blijven beschikbaar, met onder meer een link naar Home.
- De clientmetadata gebruikt een bijpassende paginatitel in plaats van de titel van de vorige pagina.
- Deze story beschrijft de bestaande React-fallback, niet een gegarandeerde HTTP-404, noindex of statisch gegenereerde foutpagina. De aanvullende server-/SEO-eisen blijven open onder FR-SEO-005 en US-109.

## Bronnen en requirements

[Navigatie](../01-navigation.md), [App.tsx](../../src/App.tsx), [RouteMetadata.tsx](../../src/components/RouteMetadata.tsx).

## Status

Bestaand gedrag vastgelegd op 22 oktober 2026 op basis van broncodecontrole; dit is geen volledige visuele of externe verificatie.
