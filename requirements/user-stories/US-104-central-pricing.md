---
id: "US-104"
title: "Configure rental pricing and see a stay total"
status: "accepted"
implements_fr:
  - "FR-PRICE-001"
  - "FR-PRICE-002"
  - "FR-PRICE-003"
  - "FR-PRICE-004"
  - "FR-PRICE-005"
  - "FR-PRICE-006"
  - "FR-PRICE-007"
focus_track: "quality"
---

# US-104: Configure rental pricing and see a stay total

**As an** owner, **I want to** configure the weekly price centrally, **so that** visitors see consistent rates and rental totals for their selected dates.

## Acceptance Criteria

- The central JSON defines EUR 1500 per school-holiday week, a 75% off-peak rate, and combined school-holiday dates and verified calendar coverage; it supplies both the rates and reservation pages.
- Before dates are selected, the reservation page shows no price summary. It does not explain seasonal pricing or display discount percentages.
- Selecting a calendar period or editing form dates immediately updates the total and number of nights.
- Seven school-holiday nights cost €1,500; seven nights outside holidays cost €1,125. A two-night stay with one night at each rate costs €375.
- Full-price dates cover Christmas, spring, May, summer and autumn across all three Dutch regions, using government-published periods. Checkout is excluded. Optional May extensions and standalone public holidays are excluded; overlapping ranges never double-count a night.
- Dates outside verified holiday-calendar coverage suppress the total and show a contact message.
- Calendar night calculations remain correct across daylight-saving changes.
- Incomplete, invalid, same-day or reversed selections have no total.
- Dutch currency formatting is used; the refundable deposit is excluded. Optional final cleaning is unchecked by default and adds €50 once per stay when selected; deselecting removes the fee. The live total and WhatsApp message reflect the current choice, including after date changes.
- Showing a rental price does not replace booking-conflict or unknown-availability feedback.

## Related Requirements

[FR-PRICE-001–007](../16-central-pricing.md)
