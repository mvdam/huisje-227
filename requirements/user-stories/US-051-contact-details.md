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
- The park phone number is displayed: 0226 391 481
- Contact persons are listed with phone numbers: Nikki (06 5330 8199) and Martin (06 5119 0382)
- `vakantieopdebongerd@proton.me` is displayed with a matching `mailto:` link, using the shared `SITE_EMAIL` configuration
- An OpenStreetMap embed shows the park location (Bongerdlaan 3, Tuitjenhorn)
- All labels and headings are in Dutch
- No template placeholder data is shown

- Contact numbers use shared `SITE_PHONES` values and consistently spaced Dutch display text across all pages and the footer; phone links use international `tel:+31…` values. WhatsApp and JSON-LD derive their machine-readable numbers from the same configuration.

## Related Requirements

- [FR-085](../06-contact.md) — Real contact information
- [FR-086](../06-contact.md) — OpenStreetMap embed

## Status

- [x] Implemented — 2026-07-03
