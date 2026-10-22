# Mobiele SEO-/prestatiemeting

Datum: 2026-10-22T19:15:53.558Z. Lighthouse 13.5.0; Google Chrome 156.0.8078.48; Node v24.20.0.

Productiebuild op de lokale statische server. Lighthouse mobile, gesimuleerde standaard mobiele netwerk-/CPU-throttling, viewport 390×844, DPR 3; één koude meting per route. Browserverificatie daarnaast op 402×874. Dit zijn labmetingen op deze machine, geen productievelddata of INP-meting.

| Route | Performance | Accessibility | SEO | LCP (s) | CLS | TBT (ms) |
| --- | --- | --- | --- | --- | --- | --- |
| / | 82 | 100 | 100 | 4.67 | 0.000 | 4 |
| /het-huisje/ | 90 | 100 | 100 | 3.38 | 0.000 | 0 |
| /fotos/ | 88 | 100 | 100 | 3.75 | 0.000 | 0 |
| /reserveren/ | 91 | 100 | 100 | 3.30 | 0.006 | 14 |

Alle acht routes ook met en zonder JavaScript gecontroleerd; geen horizontale overloop bij de gecontroleerde mobiele viewport. Clientnavigatie, actieve pagina, scrollreset en vervanging van metadata/JSON-LD gecontroleerd. Geen onbehandelde browserfouten.

Vervolg: controleer na publicatie echte statuscodes, canonicals en Search Console. Gebruik velddata voor LCP/INP/CLS op het 75e percentiel zodra voldoende verkeer beschikbaar is. Een lokale score is geen garantie voor de live website.

## Aandachtspunten uit deze run

- /: First Contentful Paint; Largest Contentful Paint; Time to Interactive; Use efficient cache lifetimes; Improve image delivery; LCP request discovery; Network dependency tree; Render-blocking requests.
- /het-huisje/: First Contentful Paint; Largest Contentful Paint; Speed Index; Time to Interactive; Use efficient cache lifetimes; Improve image delivery; LCP request discovery; Network dependency tree; Render-blocking requests.
- /fotos/: First Contentful Paint; Largest Contentful Paint; Time to Interactive; Use efficient cache lifetimes; Improve image delivery; Network dependency tree; Render-blocking requests.
- /reserveren/: First Contentful Paint; Largest Contentful Paint; Max Potential First Input Delay; Time to Interactive; Use efficient cache lifetimes; LCP request discovery; Network dependency tree; Render-blocking requests.
