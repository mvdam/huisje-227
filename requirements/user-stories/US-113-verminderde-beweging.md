---
id: "US-113"
title: "De website met minder beweging gebruiken"
status: "implemented"
implements_fr:
  - "FR-A-026"
focus_track: "quality"
---

# US-113: De website met minder beweging gebruiken

Als bezoeker die gevoelig is voor beweging wil ik dat de website mijn voorkeur voor minder animatie respecteert, zodat ik de inhoud rustig kan bekijken.

## Acceptatiecriteria

- Bij `prefers-reduced-motion: reduce` stopt de parallax op de homepage en schuift de fotocarrousel daar niet automatisch door.
- De inhoud blijft zichtbaar; reveal-effecten zijn geen voorwaarde om tekst en afbeeldingen te kunnen lezen.
- De scrollindicator en handmatige galerijbediening op de homepage gebruiken dan direct scrollen; algemene CSS-animaties en overgangen worden geminimaliseerd.
- De bewegingsvoorkeur wordt bij laden en bij wijzigingen gevolgd; handmatige bediening blijft beschikbaar.
- Los van deze voorkeur begint een paginawissel altijd direct bovenaan (US-001 / FR-008).

## Bronnen en requirements

[Toegankelijkheid](../11-accessibility.md), [Home.tsx](../../src/pages/Home.tsx), [index.css](../../src/index.css).

## Status

Bestaand gedrag vastgelegd op 22 oktober 2026 op basis van broncodecontrole; dit is geen volledige visuele of externe verificatie.
