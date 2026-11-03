# Feature Area: Footer (All Pages)

## User Stories

| ID     | User Story                                                                                                           | Source                                       |
| ------ | -------------------------------------------------------------------------------------------------------------------- | -------------------------------------------- |
| US-070 | As a visitor, I want to find contact information in the footer, so that I can reach the property owner from any page | [Footer.tsx](../src/components/Footer.tsx)  |

## Functional Requirements

| ID     | Requirement                                                                                                                                                                                    | Source                                                |
| ------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------- |
| FR-100 | The footer shall display the property address: Bongerdlaan 3, locatienr. 227, 1747 CA Tuitjenhorn, Noord-Holland                                                                                               | [Footer.tsx](../src/components/Footer.tsx)           |
| FR-101 | The footer shall display real phone numbers: park reception 0226 391 481, and/or owner contact numbers Nikki (06 5330 8199) / Martin (06 5119 0382)                                                 | [booking-info.md](../website-content/booking-info.md) |
| FR-102 | The footer shall display `vakantieopdebongerd@proton.me` with a matching `mailto:` link from shared `SITE_EMAIL` configuration                                                                                                 | [Footer.tsx](../src/components/Footer.tsx)                |
| FR-103 | The footer shall not display a newsletter signup form or newsletter messages | Product decision — 2026-10-21 |
| FR-104 | Newsletter backend integration is removed from scope; no subscription handler shall remain | Product decision — 2026-10-21 |
| FR-105 | The footer shall not display Facebook or Instagram links or a social media section | Product decision — 2026-10-21 |
| FR-106 | The footer link columns shall contain relevant links in Dutch (replace English template links "About Us", "Terms & Conditions", "Privacy Policy", "Rooms", "The Rooms & Suites", "Restaurant") | [Footer.tsx](../src/components/Footer.tsx)            |
| FR-107 | The footer shall not display the “Template door …” attribution section | Product decision — 2026-10-21 |
| FR-108 | The footer shall be consistent across all React routes                                                                                                                                          | [Footer.tsx](../src/components/Footer.tsx)            |

## Brand

The footer shows the approved mascot/chalet logo (option 2) in a separate row below both the contact details and quick links, above the copyright row: right-aligned with two columns, centered when those columns stack into one (at 768px and below), with alternative text “Vakantie op de Bongerd”; the logo keeps its proportions and fits narrow screens. See [FR-VD-050](10-visual-design.md).

## Contrast

Footer headings shall use bold light-green text on the dark background with at least 4.5:1 contrast. Contact and navigation links shall remain readable, as required by [FR-A-001](11-accessibility.md).

## Current Scope

The footer contains two columns: contact details and Dutch navigation links. The bottom row retains the site copyright and website link. Columns stack on phones. At 768px and below, quick links have no extra list margins or gaps between items; each link retains a 44px minimum touch height.

Newsletter UI/integration (US-071), social links (US-072), and template attribution were removed by product decision on 21 October 2026. The earlier newsletter deferral is superseded by removal from scope. Existing story IDs are retained for traceability.
