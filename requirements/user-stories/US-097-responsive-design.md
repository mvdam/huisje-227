# US-097: Responsive Design

**As a** mobile visitor,
**I want to** use the website comfortably on any screen size,
**so that** I can browse, read content, and interact with forms without horizontal scrolling or misaligned layouts.

## Feature Area

[Accessibility](../11-accessibility.md)

## Acceptance Criteria

- On phones, homepage and house-page availability forms fill their container in a left-aligned grid: arrival/departure share a row above 380px and stack at narrower widths; adults, children and baby counts share a row; the action button fills a separate row.
- Contact and reservation controls and action buttons fill their available width, have at least 50px touch height and 16px text, and do not overflow with native date controls or long email addresses.

- The website is usable on viewports from 320px to 2560px wide
- No horizontal scrollbar appears at any supported viewport width
- Content reflows into a single column on narrow viewports (<576px) without loss of information
- All touch targets (buttons, links, form controls) are at least 44×44px on mobile
- Images and media scale proportionally without overflowing their containers
- Base font size is at least 16px; text is readable without zooming on mobile devices
- Navigation collapses into a mobile-friendly menu on small screens

## Related Requirements

- [FR-A-020](../11-accessibility.md) — Responsive layout 320px–2560px
- [FR-A-021](../11-accessibility.md) — Minimum 44×44px touch targets
- [FR-A-022](../11-accessibility.md) — Single-column reflow on narrow viewports
- [FR-A-023](../11-accessibility.md) — Proportional image/media scaling
- [FR-A-024](../11-accessibility.md) — Minimum 16px base font size
- [FR-A-025](../11-accessibility.md) — Mobile form grids, full-width actions and comfortable controls

## Status

- [x] Implemented — 2026-07-03
