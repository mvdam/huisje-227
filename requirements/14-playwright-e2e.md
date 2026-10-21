# Feature Area: Playwright End-to-End Testing

De volledige publieke navigatiestructuur moet end-to-end worden getest met Playwright. De tests gebruiken de gebouwde of lokaal geserveerde React-app en mogen niet afhankelijk zijn van een backend.

## User Stories

| ID | User Story | Source |
| --- | --- | --- |
| US-101 | Als beheerder wil ik alle pagina's uit de hoofdnavigatie automatisch in een echte browser testen, zodat kapotte routes, navigatieproblemen en deploymentregressies vóór publicatie worden gevonden | [Navigation.tsx](../src/components/Navigation.tsx) |

## Functional Requirements — Paginadekking

| ID | Requirement | Source |
| --- | --- | --- |
| FR-E2E-001 | De end-to-endtests moeten met Playwright Test worden uitgevoerd | [package.json](../package.json) |
| FR-E2E-002 | Iedere route uit de hoofdnavigatie moet worden getest: `/`, `/het-huisje`, `/aankomst-vertrek`, `/tarieven`, `/het-park`, `/reserveren` en `/contact` | [Navigation.tsx](../src/components/Navigation.tsx) |
| FR-E2E-003 | Iedere pagina moet rechtstreeks via haar URL kunnen worden geopend en een succesvolle applicatieweergave met de verwachte unieke hoofdinhoud tonen | [App.tsx](../src/App.tsx) |
| FR-E2E-004 | De tests moeten vanaf Home via de zichtbare hoofdnavigatie naar iedere andere navigatieroute klikken en de resulterende URL en actieve navigatiestatus controleren | [Navigation.tsx](../src/components/Navigation.tsx) |
| FR-E2E-005 | Tijdens iedere paginatest mogen geen onbehandelde paginafouten of onverwachte browserconsolefouten optreden | [App.tsx](../src/App.tsx) |

## Functional Requirements — Viewports en uitvoering

| ID | Requirement | Source |
| --- | --- | --- |
| FR-E2E-006 | De navigatieroutes moeten minimaal in een desktop-Chromiumproject worden getest | [Navigation.css](../src/components/Navigation.css) |
| FR-E2E-007 | De mobiele navigatie moet in een mobiel Chromiumviewport worden geopend en gebruikt om alle navigatieroutes te bereiken | [Navigation.tsx](../src/components/Navigation.tsx), [Navigation.css](../src/components/Navigation.css) |
| FR-E2E-008 | Playwright moet de testserver automatisch starten en een bestaande lokale server kunnen hergebruiken | [package.json](../package.json) |
| FR-E2E-009 | Mislukte tests moeten ten minste een trace en screenshot bewaren voor diagnose | `playwright.config.ts` (te implementeren) |
| FR-E2E-010 | De GitHub Actions-workflow moet de Playwright-tests vóór de upload en deployment van het Pages-artifact uitvoeren; een mislukte E2E-test moet deployment blokkeren | [static.yml](../.github/workflows/static.yml) |
| FR-E2E-011 | De E2E-suite moet lokaal via één gedocumenteerd npm-script uitvoerbaar zijn | [package.json](../package.json) |

## Status

- [ ] Geaccepteerd, nog te implementeren — 2026-09-02
