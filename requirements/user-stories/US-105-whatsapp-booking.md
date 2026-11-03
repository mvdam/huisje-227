---
id: "US-105"
title: "Request a booking via WhatsApp"
status: "accepted"
implements_fr:
  - "FR-WA-001"
  - "FR-WA-002"
  - "FR-WA-003"
  - "FR-WA-005"
  - "FR-WA-006"
  - "FR-WA-007"
  - "FR-WA-008"
  - "FR-WA-009"
focus_track: "quality"
---

# US-105: Request a booking via WhatsApp

**As a** visitor, **I want to** send my selected stay and details to Martin through WhatsApp, **so that** I can reach the owner directly.

## Acceptance Criteria

- The recipient is Martin at 06 5119 0382, using wa.me/31651190382.
- The button reads “Aanvragen via WhatsApp”.
- A valid available selection produces a Dutch booking request with all guest/contact details, dates, guest counts, total rental price, nights and optional comments.
- Changing dates updates the dates and price included in the message. Invalid/conflicting dates or missing availability/pricing prevent opening WhatsApp.
- The visitor reviews the message and presses Send in WhatsApp; opening the link neither confirms sending nor reserves dates.
- Entries remain available when returning or cancelling; phone/email alternatives remain visible.
- The message preserves Dutch accents, special characters and line breaks through URL encoding.
- No backend or messaging API credentials are required.

- The message explicitly states whether final cleaning was selected; the current total includes its one-time €50 fee only when selected, and excludes the refundable deposit.
- After editing form fields, the previously prepared WhatsApp link is cleared so the visitor prepares a fresh message; a fallback “Open WhatsApp” link is available after preparing a request.

## Related Requirements

[WhatsApp form submission](../17-whatsapp-form-submission.md), [US-060](US-060-reservation-form.md).

## Implementation Status

- [x] WhatsApp handoff implemented and verified with automated tests — 2026-10-21.
