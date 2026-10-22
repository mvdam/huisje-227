# US-070: Footer Contact Information

**As a** visitor,
**I want to** find contact information in the footer,
**so that** I can reach the property owner from any page.

## Source

- [Footer.tsx](../../src/components/Footer.tsx)

## Feature Area

[Footer](../08-footer.md)

## Acceptance Criteria

- The footer displays the real property address (Bongerdlaan 3, locatienr. 227, 1747 CA Tuitjenhorn, Noord-Holland)
- A real phone number is displayed
- `vakantieopdebongerd@proton.me` is displayed with a matching `mailto:` link, using the shared `SITE_EMAIL` configuration
- All footer labels and link text are in Dutch
- The footer is identical across all pages

- Dutch quick links lead to the house, park, rates, reservation and contact routes. The copyright row and public website link remain visible.
- The approved logo appears below the contact/link columns, right-aligned on desktop and centered when stacked; mobile quick links have compact spacing while retaining touch targets (US-111).
- No newsletter form, Facebook/Instagram section or template attribution is shown; US-071 and US-072 remain retired.

## Related Requirements

- [FR-100](../08-footer.md) — Property address
- [FR-101](../08-footer.md) — Real phone number
- [FR-102](../08-footer.md) — Real email address
- [FR-108](../08-footer.md) — Footer consistency across pages

## Status

- [x] Implemented — 2026-07-03
