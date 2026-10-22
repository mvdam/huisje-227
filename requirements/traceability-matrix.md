# Requirements Traceability

This matrix records cross-feature links. A complete inventory of current routes, shared features and their user stories is available in the [story coverage audit](user-story-coverage-2026-10-22.md). Existing feature areas retain their detailed requirement-to-story links.

| Requirement | User story | Behavior |
| --- | --- | --- |
| [FR-RES-001](15-central-reservation-data.md) | [US-102](user-stories/US-102-central-reservation-data.md) | One central JSON source keyed by year |
| [FR-RES-002](15-central-reservation-data.md) | [US-102](user-stories/US-102-central-reservation-data.md) | ISO season and reservation ranges |
| [FR-RES-003](15-central-reservation-data.md) | [US-102](user-stories/US-102-central-reservation-data.md) | Preserve confirmed data during migration |
| [FR-RES-004](15-central-reservation-data.md) | [US-103](user-stories/US-103-yearly-availability.md) | Overview and checks consume the same data |
| [FR-RES-005](15-central-reservation-data.md) | [US-103](user-stories/US-103-yearly-availability.md) | Configured-year selection |
| [FR-RES-006](15-central-reservation-data.md) | [US-103](user-stories/US-103-yearly-availability.md) | Missing years never imply availability |
| [FR-RES-007](15-central-reservation-data.md) | [US-103](user-stories/US-103-yearly-availability.md) | End-exclusive ranges and season boundaries |
| [FR-RES-008](15-central-reservation-data.md) | [US-102](user-stories/US-102-central-reservation-data.md) | Owner editing and deployment instructions |
| [FR-098](07-reserveren.md), [FR-099](07-reserveren.md) | [US-103](user-stories/US-103-yearly-availability.md), [US-060](user-stories/US-060-reservation-form.md) | Reservation overview and form feedback |
| [FR-RES-009](15-central-reservation-data.md) | [US-103](user-stories/US-103-yearly-availability.md) | Accessible clickable periods fill form dates and update selection and price |
| [FR-RES-010](15-central-reservation-data.md) | [US-103](user-stories/US-103-yearly-availability.md) | Hide expired periods and empty years, with visible-year fallback and empty state |
| [FR-071](05-aankomst-vertrek-tarieven.md) | [US-041](user-stories/US-041-rates-conditions.md), [US-104](user-stories/US-104-central-pricing.md) | Central school-holiday and off-peak rates replace the previous fixed price |
| [FR-PRICE-001–007](16-central-pricing.md) | [US-104](user-stories/US-104-central-pricing.md) | Central seasonal rates and official combined holiday dates; show totals after date selection without pricing explanations |
| [FR-070](05-aankomst-vertrek-tarieven.md) | [US-040](user-stories/US-040-arrival-departure.md), [US-041](user-stories/US-041-rates-conditions.md), [US-060](user-stories/US-060-reservation-form.md) | Saturday arrival after 12:00 and departure before 10:00, stated on practical information, rates and reservation pages |
| [FR-WA-001–009](17-whatsapp-form-submission.md) | [US-105](user-stories/US-105-whatsapp-booking.md), [US-106](user-stories/US-106-whatsapp-contact.md) | Validated WhatsApp messages to Martin; visitor sends, no backend or delivery claim |
| [FR-082/083](06-contact.md), [FR-095/096](07-reserveren.md) | [US-050](user-stories/US-050-contact-form.md), [US-060](user-stories/US-060-reservation-form.md) | WhatsApp handoff and explicit Dutch button labels supersede backend submission |
| [FR-085](06-contact.md), [FR-097](07-reserveren.md), [FR-102](08-footer.md) | [US-051](user-stories/US-051-contact-details.md), [US-060](user-stories/US-060-reservation-form.md), [US-070](user-stories/US-070-footer-contact.md) | Shared SITE_EMAIL supplies vakantieopdebongerd@proton.me and matching mailto links on contact, reservation and footer |
| [FR-103–105 and FR-107](08-footer.md) | [US-071](user-stories/US-071-newsletter.md), [US-072](user-stories/US-072-social-media.md) (retired) | Remove newsletter, Facebook/Instagram links and template attribution; keep contact and navigation |
| [FR-PHOTO-001–010](18-fotos-pagina.md) | [US-107](user-stories/US-107-fotos-pagina.md) | Aparte fotopagina met mapgestuurde slider, mobiele/toegankelijke bediening en navigatielink |
| [FR-VD-044/045](10-visual-design.md) | [US-092](user-stories/US-092-holiday-vibe.md), [US-095](user-stories/US-095-color-contrast.md) | Shared heading typography, spacing and accessible colors across all pages |
| [FR-VD-050–052](10-visual-design.md) | [US-001](user-stories/US-001-site-navigation.md), [US-070](user-stories/US-070-footer-contact.md), [US-092](user-stories/US-092-holiday-vibe.md) | Approved mascot logo, matching browser/app icons and social preview |
| [FR-SEO-001–014 / NFR-SEO-001–003](19-seo-optimalisatie.md) | [US-108](user-stories/US-108-seo-vindbaarheid.md), [US-109](user-stories/US-109-technische-seo.md) | Statische route-inhoud, sitemap/canonicals, lokale/schema-informatie en automatische SEO-/HTTP-controles geïmplementeerd; externe/live verificatie blijft open |
| [FR-HOME-DATE-001–003](02-homepage.md) | [US-110](user-stories/US-110-availability-date-selection.md), [US-013](user-stories/US-013-check-availability.md) | Homepage minima follow the first future free period; checkout moves with arrival and invalid checkout is cleared; empty availability disables the checker |
| [FR-VD-050–052](10-visual-design.md) | [US-111](user-stories/US-111-herkenbare-huisstijl.md) | Recognizable mascot branding across header, responsive footer, favicons/app icons and existing client social metadata |
| [FR-009](01-navigation.md) | [US-112](user-stories/US-112-onbekende-pagina.md) | Dutch client-side unknown-page heading, shared navigation and matching client title; HTTP SEO behavior remains planned |
| [FR-A-026](11-accessibility.md), [FR-013](02-homepage.md) | [US-113](user-stories/US-113-verminderde-beweging.md) | Reduced-motion preference stops homepage parallax/autoplay and keeps content visible and manually operable |
