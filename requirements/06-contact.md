# Feature Area: Contact

## User Stories

| ID     | User Story                                                                                                            | Source                                         |
| ------ | --------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------- |
| US-050 | As a visitor, I want to send a message to the property owner, so that I can ask questions or make inquiries           | [Contact.tsx](../src/pages/Contact.tsx)  |
| US-051 | As a visitor, I want to see the property's contact details (address, phone, email), so that I can reach them directly | [Contact.tsx](../src/pages/Contact.tsx) |

## Functional Requirements

| ID     | Requirement                                                                                                                                                                                                 | Source                                                                                                |
| ------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------- |
| FR-080 | The page shall display a hero section with heading "Contact" and breadcrumb trail (Home > Contact)                                                                                                          | [Contact.tsx](../src/pages/Contact.tsx)                                                          |
| FR-081 | The page shall display a contact form with fields: Naam (Name), Telefoon (Phone), E-mail, and Bericht (Message). Naam, E-mail and Bericht are required; Telefoon is optional                                                                                             | [Contact.tsx](../src/pages/Contact.tsx)                                                         |
| FR-082 | The contact form shall open a validated, prefilled WhatsApp inquiry to Martin at `0651190382` (`31651190382` in the link), without a backend. The visitor sends it in WhatsApp; the website shall never claim delivery | [WhatsApp form submission](17-whatsapp-form-submission.md) |
| FR-083 | The form button shall read “Verstuur via WhatsApp” | [WhatsApp form submission](17-whatsapp-form-submission.md) |
| FR-084 | All form labels shall be in Dutch                                                                                                                                                                           | [Contact.tsx](../src/pages/Contact.tsx)                                                         |
| FR-085 | The page shall display real contact information: address (Bongerdlaan 3, locatienr. 227, 1747 CA Tuitjenhorn), park phone (022-6391481), contact persons Nikki (0653308199) and Martin (0651190382), and email `vakantieopdebongerd@proton.me` with a matching `mailto:` link from shared `SITE_EMAIL` configuration | [Contact.tsx](../src/pages/Contact.tsx), [booking-info.md](../website-content/booking-info.md) |
| FR-086 | The page shall display an OpenStreetMap embed showing the location of Capfun De Bongerd (coordinates: 52.7363, 4.7740)                                                                                      | New requirement                                                                                       |

## Implementation Status

The existing Dutch form UI and validation are implemented. WhatsApp submission is implemented and tested; see [US-106](user-stories/US-106-whatsapp-contact.md). The earlier backend delivery requirement, deferred on 2 September 2026, is superseded by this WhatsApp handoff. The UI explains that the visitor must press Send in WhatsApp and does not confirm delivery.
