---
id: "US-101"
title: "Alle navigatiepagina's end-to-end testen"
status: "accepted"
implements_fr:
  - "FR-E2E-001"
  - "FR-E2E-002"
  - "FR-E2E-003"
  - "FR-E2E-004"
  - "FR-E2E-005"
  - "FR-E2E-006"
  - "FR-E2E-007"
  - "FR-E2E-008"
  - "FR-E2E-009"
  - "FR-E2E-010"
  - "FR-E2E-011"
focus_track: "quality"
---

# US-101: Alle navigatiepagina's end-to-end testen

**Als** beheerder,
**wil ik** alle pagina's uit de hoofdnavigatie automatisch met Playwright testen,
**zodat** route-, navigatie- en deploymentproblemen worden ontdekt voordat bezoekers ermee te maken krijgen.

## Acceptatiecriteria

- **AC-1:** De suite gebruikt `@playwright/test` en is lokaal via één npm-script uitvoerbaar.
- **AC-2:** De routes `/`, `/het-huisje`, `/aankomst-vertrek`, `/tarieven`, `/het-park`, `/reserveren` en `/contact` worden ieder rechtstreeks geopend.
- **AC-3:** Iedere route toont de verwachte unieke hoofdheading of andere unieke hoofdinhoud en niet de 404-pagina.
- **AC-4:** Vanuit Home wordt via de zichtbare desktopnavigatie naar iedere overige route geklikt; URL en actieve menu-item worden gecontroleerd.
- **AC-5:** Vanuit het mobiele menu wordt naar iedere navigatieroute genavigeerd en sluit het menu na selectie.
- **AC-6:** De suite controleert op onbehandelde paginafouten en onverwachte consolefouten.
- **AC-7:** Playwright start automatisch de lokale testserver en hergebruikt die lokaal wanneer hij al draait.
- **AC-8:** Bij falen worden een screenshot en Playwright-trace bewaard.
- **AC-9:** GitHub Actions installeert Chromium en voert de E2E-suite vóór artifact-upload en deployment uit.
- **AC-10:** Een mislukte Playwright-test blokkeert de GitHub Pages-deployment.
- **AC-11:** De tests zijn backendonafhankelijk en versturen geen contact-, reserverings- of nieuwsbriefgegevens.

## Gerelateerde requirements

- [FR-E2E-001 t/m FR-E2E-011](../14-playwright-e2e.md)
- [US-003 Mobiele navigatie](US-003-mobile-navigation.md)
- [US-097 Responsive design](US-097-responsive-design.md)
- [US-099 GitHub Pages deployment](US-099-github-pages-deployment.md)

## Wijzigingsniveau

- 🟡 Standaard — introduceert een nieuwe testdependency en CI-gate, maar verandert geen publiek websitegedrag.

## Status

- [ ] Geaccepteerd, nog te implementeren — 2026-09-02

