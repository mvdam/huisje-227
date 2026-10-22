# Feature Area: Central Pricing

## User Stories

- [US-104: Configure rental pricing and see a stay total](user-stories/US-104-central-pricing.md)

## Functional Requirements

| ID | Requirement | Source |
| --- | --- | --- |
| FR-PRICE-001 | `website-content/pricing.json` shall define the central weekly rental rate and currency, EUR 1500, an off-peak multiplier of 0.75, and yearly school-holiday periods and explicit verified calendar coverage | [pricing.json](../website-content/pricing.json) |
| FR-PRICE-002 | The rates page shall display school-holiday high-season and off-peak weekly rates from the central configuration. The reservation form shall show only the selected stay’s total and night count, without explaining seasonal pricing or percentages; before a complete valid selection it shall display no price summary | [US-104](user-stories/US-104-central-pricing.md) |
| FR-PRICE-003 | A valid arrival/departure selection within verified holiday-calendar coverage shall display the total rental price and night count, updating for calendar clicks and manual edits; incomplete, invalid or non-increasing ranges shall not display a total | [US-104](user-stories/US-104-central-pricing.md) |
| FR-PRICE-004 | The rental total shall sum the applicable nightly rates: full weekly rate ÷ 7 during the combined Dutch school holidays and 75% of that rate outside it, rounded once to cents and unaffected by daylight-saving transitions | [US-104](user-stories/US-104-central-pricing.md) |
| FR-PRICE-005 | Prices shall use Dutch euro formatting and clearly state that the refundable deposit is excluded; optional cleaning is included only when selected; availability feedback shall remain visible independently | [US-104](user-stories/US-104-central-pricing.md) |
| FR-PRICE-006 | Full-price school holidays shall cover Christmas, spring, May, summer and autumn, combining Noord, Midden and Zuid using published government dates (including spring/autumn advisory dates). Optional school-specific May extensions and standalone public holidays are excluded. The JSON end is exclusive; overlapping holiday periods count each night once. Outside verified calendar coverage, show a contact message instead of guessing a total | [US-104](user-stories/US-104-central-pricing.md) |
| FR-PRICE-007 | The booking form shall offer an unchecked optional final-cleaning checkbox. Selecting it adds the centrally configured `finalCleaningFee` (EUR 50) exactly once per stay to the displayed and WhatsApp totals; deselecting removes it. The choice and included fee shall be explicit in WhatsApp, and invalid/incomplete dates shall still show no total | [US-104](user-stories/US-104-central-pricing.md) |

## Sources

[Official school holiday dates 2026–2030, Article 6](https://zoek.officielebekendmakingen.nl/stcrt-2024-19237.html).

## Traceability

FR-PRICE-001–007 → [US-104](user-stories/US-104-central-pricing.md).

## Calendar coverage

`schoolHolidays` replaces `summerHolidays`. Official/regional government dates are configured from 1 January 2026 through 1 September 2030 (`holidayCalendar.validUntil = 2030-09-02`, exclusive); autumn/Christmas 2030 are not guessed. Full calendar coverage is available for the currently published 2026 and 2027 rental seasons. Christmas ranges may cross calendar years. Changing pricing does not change reservation/season availability.

The initial current rates are €1,500 per holiday week and €1,125 outside school holidays (75%). Full weekly stays retain those exact totals; partial/mixed stays are rounded only after summing the applicable nightly rates.
