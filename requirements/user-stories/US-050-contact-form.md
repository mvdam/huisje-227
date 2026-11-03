# US-050: Contact Form

**As a** visitor,
**I want to** send a message to the property owner,
**so that** I can ask questions or make inquiries.

## Source

- [Contact.tsx](../../src/pages/Contact.tsx)

## Feature Area

[Contact](../06-contact.md)

## Acceptance Criteria

- A contact form is displayed with fields: Naam, Telefoon, E-mail, Bericht
- Telefoon is optional and marked as such; Naam, E-mail and Bericht remain required. A blank phone field is omitted from the WhatsApp message.
- All labels are in Dutch
- The submit button reads “Verstuur via WhatsApp”
- After validation, the form opens a prefilled WhatsApp inquiry to Martin at `06 5119 0382`; the visitor presses Send in WhatsApp.
- The UI explains that the visitor sends the prepared message in WhatsApp. Opening WhatsApp shall never claim delivery.

## Related Requirements

- [FR-081](../06-contact.md) — Contact form fields
- [FR-082](../06-contact.md) — WhatsApp handoff
- [FR-083](../06-contact.md) — Dutch submit button label
- [FR-084](../06-contact.md) — Dutch form labels

## Status

- [x] Form UI and validation implemented — 2026-07-03
- [x] Honest non-sending prototype message implemented — 2026-09-02
- [x] WhatsApp handoff implemented and tested — 2026-10-21; supersedes the previously deferred backend requirement.

See [WhatsApp submission](../17-whatsapp-form-submission.md) and [US-106](US-106-whatsapp-contact.md).
