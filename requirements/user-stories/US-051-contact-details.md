# US-051: Contact Details

**As a** visitor,
**I want to** see the property's contact details (address, phone, email),
**so that** I can reach them directly.

## Source

- [Contact.tsx](../../src/pages/Contact.tsx)

## Feature Area

[Contact](../06-contact.md)

## Acceptance Criteria

- The real property address is displayed: Bongerdlaan 3, locatienr. 227, 1747 CA Tuitjenhorn
- The park phone number is displayed: 022-6391481
- Contact persons are listed with phone numbers: Nikki (0653308199) and Martin (0651190382)
- `vakantieopdebongerd@proton.me` is displayed with a matching `mailto:` link, using the shared `SITE_EMAIL` configuration
- An OpenStreetMap embed shows the park location (Bongerdlaan 3, Tuitjenhorn)
- All labels and headings are in Dutch
- No template placeholder data is shown

## Related Requirements

- [FR-085](../06-contact.md) — Real contact information
- [FR-086](../06-contact.md) — OpenStreetMap embed

## Status

- [x] Implemented — 2026-07-03
