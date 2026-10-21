---
id: "US-107"
title: "Alle foto’s bekijken op een aparte fotopagina"
status: "accepted"
implements_fr:
  - "FR-PHOTO-001"
  - "FR-PHOTO-002"
  - "FR-PHOTO-003"
  - "FR-PHOTO-004"
  - "FR-PHOTO-005"
  - "FR-PHOTO-006"
  - "FR-PHOTO-007"
  - "FR-PHOTO-008"
  - "FR-PHOTO-009"
  - "FR-PHOTO-010"
focus_track: "quality"
---

# US-107: Alle foto’s bekijken op een aparte fotopagina

**Als** bezoeker wil ik op een aparte fotopagina door alle foto’s van het huisje en het park kunnen bladeren, **zodat** ik een compleet beeld krijg van mijn verblijf.

## Acceptatiecriteria

- Via “Foto’s” in het desktop- en mobiele menu kan ik `/fotos` openen; de actieve pagina wordt aangegeven.
- Alle ondersteunde foto’s uit `public/images/slider` staan één keer in de slider, in natuurlijke bestandsnaamvolgorde. De huidige 33 foto’s zijn inbegrepen.
- Toegevoegde of verwijderde foto’s worden na opnieuw bouwen en publiceren automatisch verwerkt zonder aanpassing van een handmatige bestandslijst.
- Ik zie één volledige, onvervormde foto met vorige/volgende bediening en een actuele fototeller.
- Ik kan bladeren met knoppen, pijltoetsen wanneer de slider focus heeft, en veegbewegingen op een telefoon. Ook horizontale trackpadgebaren en slepen met de muis werken; verticaal scrollen en zoomen blijven beschikbaar.
- Foto’s, knoppen en teller passen op mobiel zonder horizontale pagina-overloop; focus, contrast en aanraakruimte voldoen aan de toegankelijkheidsrequirements.
- Alternatieve teksten zijn Nederlands en beschrijven de daadwerkelijk getoonde foto’s.
- Een lege map, één foto of een laadfout wordt begrijpelijk afgehandeld.
- De bestaande homepagegalerij blijft beschikbaar en biedt de link “Bekijk alle foto’s” naar `/fotos`.

## Gerelateerde requirements

[FR-PHOTO-001–010](../18-fotos-pagina.md), [navigatie](../01-navigation.md), [toegankelijkheid](../11-accessibility.md).

## Implementatiestatus

- [x] Fotopagina, mapgestuurde slider en navigatielink geïmplementeerd.
- [x] Automatische tests en productiebuild gecontroleerd.
- [ ] Visuele mobiele/desktopcontrole: browserverbinding niet beschikbaar in deze omgeving.
