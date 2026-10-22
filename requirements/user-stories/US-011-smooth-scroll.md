# US-011: Smooth Scroll to Content

**As a** visitor,
**I want to** scroll down smoothly to the main content,
**so that** the page flows naturally.

## Source

- [Home.tsx](../../src/pages/Home.tsx)
- [Home.tsx](../../src/pages/Home.tsx)

## Feature Area

[Homepage](../02-homepage.md)

## Acceptance Criteria

- An animated mouse/scroll indicator is shown at the bottom of the hero section
- Clicking the indicator smooth-scrolls to the first content section (`#next`)
- Native smooth scrolling is used; with reduced motion enabled, scrolling is immediate (US-113)
- Any visible text associated with the scroll indicator is in Dutch

## Related Requirements

- [FR-012](../02-homepage.md) — Mouse scroll indicator with smooth-scroll

## Status

- [x] Implemented — 2026-04-08
- Note: Scroll duration uses browser native smooth scroll (not exactly 500ms)
