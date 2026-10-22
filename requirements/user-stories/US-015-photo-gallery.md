# US-015: Photo Gallery

**As a** visitor,
**I want to** browse photos in a carousel and view them full-size in a lightbox,
**so that** I can get a visual impression of the property and park.

## Source

- [Home.tsx](../../src/pages/Home.tsx)

## Feature Area

[Homepage](../02-homepage.md)

## Acceptance Criteria

- A photo carousel displays property images with autoplay
- The carousel shows 1 image on mobile, 2 on tablet, 3 on desktop
- Clicking an image opens it in a full-size lightbox
- Users can navigate between images within the lightbox
- The carousel pauses autoplay when hovered
- Section heading and any captions are in Dutch
- All image alt text is descriptive and in Dutch

- Autoplay also pauses while keyboard focus is inside the gallery. The “Bekijk alle foto’s” link opens `/fotos` (US-107).
- Reduced-motion behavior follows [US-113](US-113-verminderde-beweging.md); full-size lightbox controls trap focus and return it on close.

## Related Requirements

- [FR-026](../02-homepage.md) — Carousel with 33 images
- [FR-027](../02-homepage.md) — Responsive item counts and autoplay
- [FR-028](../02-homepage.md) — Accessible React lightbox gallery
- [FR-029](../02-homepage.md) — Hidden carousel dots
- [FR-030](../02-homepage.md) — Pause on hover

## Status

- [x] React/CSS scroll-snap gallery and lightbox implemented — 2026-04-08
- [x] Complete modal semantics, background isolation and reduced-motion behavior implemented — 2026-09-02
