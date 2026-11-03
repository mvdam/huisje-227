---
id: "US-106"
title: "Contact the owner via WhatsApp"
status: "accepted"
implements_fr:
  - "FR-WA-001"
  - "FR-WA-002"
  - "FR-WA-004"
  - "FR-WA-005"
  - "FR-WA-006"
  - "FR-WA-007"
  - "FR-WA-008"
  - "FR-WA-009"
focus_track: "quality"
---

# US-106: Contact the owner via WhatsApp

**As a** visitor, **I want to** send my contact inquiry to Martin through WhatsApp, **so that** I can reach the owner directly.

## Acceptance Criteria

- The recipient is Martin at 06 5119 0382, using wa.me/31651190382.
- The button reads “Verstuur via WhatsApp”.
- A valid contact form produces a Dutch inquiry with name, email and message, plus phone if supplied. Phone is optional; leaving it blank does not block the handoff. Missing required fields or an invalid email prevent opening WhatsApp.
- The visitor reviews the message and presses Send in WhatsApp; the website never claims the message was delivered.
- Entries remain available when returning or cancelling; phone/email alternatives remain visible.
- The message preserves Dutch accents, special characters and line breaks through URL encoding.
- No backend or messaging API credentials are required.

- After editing the form, the previously prepared WhatsApp link is cleared. If the app does not open, a fallback “Open WhatsApp” link exposes the same prepared message.

## Related Requirements

[WhatsApp form submission](../17-whatsapp-form-submission.md), [US-050](US-050-contact-form.md).

## Implementation Status

- [x] WhatsApp handoff implemented and verified with automated tests — 2026-10-21.
