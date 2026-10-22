---
id: "US-110"
title: "Beschikbare aankomst- en vertrekdatums kiezen"
status: "implemented"
implements_fr:
  - "FR-HOME-DATE-001"
  - "FR-HOME-DATE-002"
  - "FR-HOME-DATE-003"
focus_track: "quality"
---

# US-110: Beschikbare aankomst- en vertrekdatums kiezen

Als bezoeker wil ik dat de datumvelden op de homepage aansluiten op de gepubliceerde beschikbaarheid, zodat ik een bruikbare periode kan kiezen.

## Acceptatiecriteria

- De minimale aankomstdatum is de start van de eerste vrije kalenderperiode waarvan de start op of na vandaag ligt, berekend met de lokale kalenderdatum en de centrale reserveringsgegevens.
- Gereserveerde weken en weken waarvan de start al voorbij is worden voor deze minimumdatum overgeslagen; indien nodig wordt het volgende gepubliceerde seizoen gebruikt.
- Zonder toekomstige vrije periode zijn beide datumvelden en de beschikbaarheidsknop uitgeschakeld en verschijnt een Nederlandse melding.
- Zodra aankomst is ingevuld, is de minimale vertrekdatum de volgende kalenderdag, ook over maand-, jaar- en zomertijdgrenzen. Dit bepaalt de invoergrens; de informatie over zaterdagse wisseldagen blijft zichtbaar op de praktische en reserveringspagina’s.
- Een reeds ingevulde vertrekdatum op of vóór een nieuw gekozen aankomstdatum wordt gewist; een latere vertrekdatum blijft staan.
- Na wissen van aankomst valt de minimumvertrekdatum terug op de eerste beschikbare aankomstdatum.
- Het formulier geeft de gekozen ISO-datums en aantallen volwassenen, kinderen en baby’s door aan `/reserveren`. De reserveringspagina controleert de hele periode; een minimumdatum betekent niet dat alle latere datums vrij zijn.

## Bronnen en requirements

[Homepage](../02-homepage.md), [Home.tsx](../../src/pages/Home.tsx), [reserveringsgegevens](../../src/data/reservations.ts), [regressietests](../../src/data/reservations.test.tsx).

## Status

Bestaand gedrag vastgelegd op 22 oktober 2026 op basis van broncodecontrole; dit is geen volledige visuele of externe verificatie.
