# US-001: Site Navigation

**As a** visitor,
**I want to** navigate between all pages of the site via a menu,
**so that** I can find relevant information about the property.

## Source

- [Navigation.tsx](../../src/components/Navigation.tsx)

## Feature Area

[Navigation](../01-navigation.md)

## Acceptance Criteria

- The responsive header shows the approved mascot/chalet logo (option 2) as a home link with accessible name “Vakantie op de Bongerd”.

- The navigation menu is visible on all pages
- The menu contains links to: Home, Het huisje, Aankomst & Vertrek, Tarieven & Voorwaarden, Het Park, Foto’s, Contact, and Reserveren
- All menu labels are in Dutch
- Each link navigates to the correct page
- The header switches to its scrolled appearance after passing 200px scroll distance.

- Iedere paginawissel begint direct bovenaan zonder scrollanimatie, ook bij terug/vooruit navigeren of opnieuw openen van dezelfde route.

## Related Requirements

- [FR-001](../01-navigation.md) — Navigation menu link targets
- [FR-006](../01-navigation.md) — Consistent navigation across all pages

- [FR-008](../01-navigation.md) — Instant scroll reset on navigation

## Status

- [x] Implemented — 8 April 2026
