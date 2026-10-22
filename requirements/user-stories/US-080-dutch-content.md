# US-080: Dutch Language & Real Content

**As a** visitor,
**I want** all pages to be in Dutch with real property information,
**so that** the site feels professional and trustworthy.

## Source

- All React routes and shared components

## Feature Area

[Template Cleanup](../09-template-cleanup.md)

## Acceptance Criteria

- All page titles use "Vakantie op de Bongerd" with a page-specific variant
- All navigation labels are in Dutch across all pages
- All form labels and buttons are in Dutch
- All content text is in Dutch
- No English template text remains visible to visitors
- SEO metadata uses route-specific Dutch descriptions and real author values. Meta-keywords are not an SEO acceptance criterion; see [SEO-optimalisatie](../19-seo-optimalisatie.md).

## Related Requirements

- [FR-TC-001](../09-template-cleanup.md) — Page titles
- [FR-TC-002](../09-template-cleanup.md) — Logo text
- [FR-TC-003](../09-template-cleanup.md) — SEO meta tags
- [FR-TC-010](../09-template-cleanup.md) — Navigation localization
- [FR-TC-020 through FR-TC-073](../09-template-cleanup.md) — Per-page content localization

## Status

- [x] Dutch content and template cleanup implemented — 2026-07-03
- [x] Author metadata and route-specific metadata implemented and verified — 2026-09-02
