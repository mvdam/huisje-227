# US-003: Mobile Navigation

**As a** mobile visitor,
**I want** a hamburger menu toggle,
**so that** I can access navigation on small screens.

## Source

- [Navigation.tsx](../../src/components/Navigation.tsx)
- [Navigation.tsx](../../src/components/Navigation.tsx)

## Feature Area

[Navigation](../01-navigation.md)

## Acceptance Criteria

- A hamburger icon is displayed on mobile/small screen viewports
- Tapping the icon toggles the navigation menu open/closed
- The menu opens with a fade animation (400ms)
- The menu can be closed by tapping the toggle again
- The mobile navigation displays all menu labels in Dutch

- Selecting a menu link or the home logo closes the mobile menu; Escape closes it while focus is in the navigation. The toggle exposes its expanded state and controlled menu to assistive technology.

## Related Requirements

- [FR-003](../01-navigation.md) — Mobile menu toggle with fade animation

## Status

- [x] Implemented — 8 April 2026
