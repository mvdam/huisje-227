---
id: "US-111"
title: "Herkenbaar logo en browsericonen"
status: "implemented"
implements_fr:
  - "FR-VD-050"
  - "FR-VD-051"
  - "FR-VD-052"
focus_track: "quality"
---

# US-111: Herkenbaar logo en browsericonen

Als bezoeker wil ik vakantiehuis 227 herkennen aan een consequent logo op de website, in mijn browsertab en bij delen, zodat ik de accommodatie eenvoudig terugvind.

## Acceptatiecriteria

- Header en footer gebruiken het goedgekeurde mascotte/huisjelogo met de sitenaam als alternatieve tekst; het headerlogo verwijst naar Home.
- Het logo schaalt zonder vervorming en past naast de mobiele navigatie.
- Het footerlogo staat onder contact en snelle links: rechts bij twee kolommen, gecentreerd wanneer de kolommen onder elkaar staan.
- Favicon, Apple-touchicoon en manifesticonen gebruiken de bijpassende mascotte, inclusief een maskable variant met veilige marge.
- De bestaande clientmetadata gebruikt dezelfde 1200×630-deelafbeelding met absolute URL en alt-tekst; volledige SEO-prerendering valt onder US-108/109 en is hiermee niet als voltooid aangemerkt.

## Bronnen en requirements

[Huisstijl](../10-visual-design.md), [Navigation.tsx](../../src/components/Navigation.tsx), [Footer.tsx](../../src/components/Footer.tsx), [RouteMetadata.tsx](../../src/components/RouteMetadata.tsx), [brandingtests](../../src/branding.test.ts).

## Status

Bestaand gedrag vastgelegd op 22 oktober 2026 op basis van broncodecontrole; dit is geen volledige visuele of externe verificatie.
