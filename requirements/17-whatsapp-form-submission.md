# Feature Area: WhatsApp Form Submission

## Status

Implemented for contact and booking requests. Both forms validate locally and open a prepared WhatsApp message; the visitor sends it in WhatsApp. This replaces the previous backend requirement.

## User Stories

- [US-105: Request a booking via WhatsApp](user-stories/US-105-whatsapp-booking.md)
- [US-106: Contact the owner via WhatsApp](user-stories/US-106-whatsapp-contact.md)

## Functional Requirements

| ID | Requirement | Story |
| --- | --- | --- |
| FR-WA-001 | Both forms shall use one centrally configured WhatsApp recipient: Martin, Dutch number `06 5119 0382`, international number `+31651190382`, click-to-chat digits `31651190382` | US-105, US-106 |
| FR-WA-002 | After successful form validation and an explicit visitor action, the form shall open `https://wa.me/31651190382?text=<URL-encoded message>` using WhatsApp click to chat, without a website backend, messaging API or API credentials | US-105, US-106 |
| FR-WA-003 | The booking message shall be in Dutch, identify itself as a booking request for holiday home 227, and include name, phone, email, arrival and departure dates, adults, children, babies, the calculated total rental price and night count, and any comments. Dates and price shall match the form’s current selection; the optional final-cleaning choice and its inclusion in the total shall be explicit, while the refundable deposit remains excluded | US-105 |
| FR-WA-004 | The contact message shall be in Dutch, identify itself as a contact inquiry for holiday home 227, and include name, email and the visitor’s message, plus phone only if entered. Phone is optional in the contact form; an empty phone field shall not block submission or create an empty message line | US-106 |
| FR-WA-005 | Booking and contact buttons shall read “Aanvragen via WhatsApp” and “Verstuur via WhatsApp” respectively. The UI shall explain briefly that WhatsApp opens with a prepared message and the visitor must press Send there | US-105, US-106 |
| FR-WA-006 | Required-field, email and date validation shall complete before opening WhatsApp. Booking requests shall be blocked for invalid or conflicting dates and for dates without published availability or a calculable rental price; the form shall explain the issue | US-105, US-106 |
| FR-WA-007 | Opening WhatsApp shall never produce a sent/delivered confirmation, confirm a booking, or modify reservation JSON. The visitor may review/edit the prepared message; sending and owner confirmation happen in WhatsApp | US-105, US-106 |
| FR-WA-008 | Accents, spaces, line breaks and special characters shall survive message encoding. User data shall be placed only in the encoded text parameter of the fixed recipient link | US-105, US-106 |
| FR-WA-009 | If the visitor cannot use WhatsApp or cancels, their form entries shall remain available and the UI shall retain phone/email alternatives. Returning to the website shall not be interpreted as proof that a message was sent | US-105, US-106 |

## Traceability

- FR-WA-001–003, FR-WA-005–009 → US-105; extends US-060 and replaces the backend approach in FR-095/FR-096.
- FR-WA-001–002, FR-WA-004–009 → US-106; extends US-050 and replaces the backend approach in FR-082/FR-083.

## Verification

`src/whatsapp.test.tsx` covers the fixed recipient, encoded Dutch text and line breaks, both forms’ message content, manual/calendar date selection and current seasonal price, invalid fields and unavailable dates, missing pricing, retained entries and retry links, and unchanged reservation data. WhatsApp opening is mocked; tests do not send messages.

## Reference

[WhatsApp: How to use click to chat](https://faq.whatsapp.com/5913398998672934).
