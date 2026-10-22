# Feature Area: SEO-optimalisatie

## Status en doel

De code is geïmplementeerd en lokaal gecontroleerd op 22 oktober 2026. Externe validatie, live HTTP-/indexatiecontrole en Search Console volgen na publicatie; veldmetingen vereisen voldoende productiegebruik. Doel is dat zoekmachines de pagina’s correct kunnen vinden, lezen en onderscheiden en dat bezoekers relevante zoek- en deelvoorbeelden zien. Een hogere positie of opname in zoekresultaten wordt niet gegarandeerd.

De React/Vite-build rendert nu iedere route naar eigen statische HTML met routegebonden titels, beschrijvingen, canonicals, social-cardvelden en JSON-LD. Sitemap en robots.txt worden uit de centrale configuratie gegenereerd. De pagina’s moeten geschikt blijven voor statische hosting via GitHub Pages; een backend is hiervoor niet vereist.

## User stories

- [US-108: Vakantiehuis 227 vinden via zoekmachines](user-stories/US-108-seo-vindbaarheid.md)
- [US-109: Technische SEO onderhouden en controleren](user-stories/US-109-technische-seo.md)

## Scope

Alle publieke routes: `/`, `/het-huisje`, `/het-park`, `/aankomst-vertrek`, `/tarieven`, `/reserveren`, `/contact` en `/fotos`. Nieuwe publieke routes worden via dezelfde centrale configuratie meegenomen.

## Functionele requirements

| ID | Requirement | Story |
| --- | --- | --- |
| FR-SEO-001 | Iedere indexeerbare route heeft een unieke, inhoudelijk passende Nederlandse paginatitel en meta-description, één duidelijke H1 en een logische koppenhiërarchie. De titel bevat waar passend de sitenaam en het onderwerp; de description beschrijft echte inhoud en vermijdt keyword stuffing | US-108 |
| FR-SEO-002 | De initiële HTML-response bevat de routespecifieke titel, description, canonical, H1, belangrijkste tekst en interne links, zonder afhankelijkheid van JavaScript-uitvoering. Gebruik bijvoorbeeld statische prerendering tijdens de build; React-interactie blijft daarna werken | US-109 |
| FR-SEO-003 | De publieke HTTPS-origin `https://www.vakantieopdebongerd.nl`, routepaden en metadata worden centraal beheerd. Iedere pagina heeft precies één absolute canonical naar haar voorkeurs-URL; queryparameters voor datums/gasten en fragmenten maken geen extra indexeerbare URL’s. Canonicals, interne links en sitemap gebruiken dezelfde trailing-slashconventie en correcte deployment-base-path | US-109 |
| FR-SEO-004 | De build genereert `sitemap.xml` met alle indexeerbare voorkeurs-URL’s en zonder onbekende routes of queryvarianten. `robots.txt` verwijst naar de absolute sitemap-URL en blokkeert publieke inhoud, CSS, JavaScript en afbeeldingen niet. `lastmod` wordt alleen opgenomen als een betrouwbare inhoudswijzigingsdatum bekend is | US-109 |
| FR-SEO-005 | Een rechtstreeks verzoek of refresh op iedere bestaande route levert de juiste pagina met HTTP 200; onbekende routes behouden HTTP 404 en een niet-indexeerbare foutpagina. Een generieke SPA-404-fallback mag niet de normale toegang tot geldige routes vormen | US-109 |
| FR-SEO-006 | Alle indexeerbare pagina’s zijn bereikbaar via normale interne `<a href>`-links. De navigatie, breadcrumbs en contextlinks hebben betekenisvolle Nederlandse linkteksten; kapotte interne links en verweesde publieke pagina’s ontbreken | US-108 |
| FR-SEO-007 | De inhoud beschrijft natuurlijk en correct vakantiehuis 227 op Capfun De Bongerd in Tuitjenhorn, Noord-Holland. Relevante details zoals slaapkamers, voorzieningen, tarieven en zaterdagse aankomst/vertrek sluiten aan op de zichtbare inhoud en centrale gegevens. De website wordt niet gepresenteerd als de officiële parkwebsite | US-108 |
| FR-SEO-008 | Naam, adres, locatienr. 227, eigenaarcontacten en `vakantieopdebongerd@proton.me` zijn consequent op contactpagina, reserveringspagina, footer en in eventuele structured data. Parkreceptie en verhuurder worden duidelijk onderscheiden | US-108 |
| FR-SEO-009 | Relevante pagina’s bevatten valide JSON-LD voor de website, de verhuuraccommodatie en waar van toepassing breadcrumbs, met stabiele absolute identifiers/URL’s. Kies passende Schema.org-typen en publiceer alleen feiten die ook op de website staan. Verzin geen ratings, exacte huiscoördinaten, beschikbaarheid of prijzen; eventuele prijs/aanboddata komen uit de centrale bronnen | US-109 |
| FR-SEO-010 | Open Graph- en social-cardvelden bevatten routespecifieke titel, beschrijving en absolute URL plus een bereikbare deelafbeelding met alt-tekst en juiste afmetingen. Ze staan al in de initiële HTML en veranderen correct bij clientnavigatie. De goedgekeurde mascotte-huisjelogoafbeelding blijft de standaard | US-108 |
| FR-SEO-011 | Informatieve afbeeldingen hebben passende Nederlandse alt-teksten en vaste afmetingen of een gereserveerde aspectratio. Lever passende afbeeldingsgroottes en moderne formaten waar nuttig; laad afbeeldingen buiten beeld uitgesteld. De eerste zichtbare hoofdafbeelding wordt niet onnodig lazy geladen | US-108 |
| FR-SEO-012 | De primaire pagina-taal is `nl`; pagina’s zijn mobiel bruikbaar, behouden de gedeelde headingstijlen en leesbaar contrast en hebben geen horizontale overloop. Bestaande toegankelijke formulier-, slider- en toetsenbordbediening blijft werken | US-108 |
| FR-SEO-013 | Zoekmachines krijgen geen placeholdermetadata, ontwikkel-URL’s, testdata of onbedoelde `noindex` op productiepagina’s. Bij routewissels blijven geen dubbele of oude metadata/JSON-LD-blokken achter. De meta-keywords-tag is geen acceptatiecriterium of optimalisatiemaatregel | US-109 |
| FR-SEO-014 | De repository bevat instructies voor eigenaarsverificatie in Google Search Console, sitemapindiening en controle van indexatie/canonicals en mobiele prestaties. Externe accountconfiguratie of indiening gebeurt uitsluitend met de daarvoor benodigde toegang en opdracht; de code-implementatie wordt apart beoordeeld | US-109 |

## Niet-functionele requirements en verificatie

| ID | Requirement | Bewijs |
| --- | --- | --- |
| NFR-SEO-001 | Automatische controles toetsen alle publieke routes in de productiebuild: unieke metadata, initiële HTML-inhoud, canonicals, sitemapdekking, robots-verwijzing, interne links en parseerbare JSON-LD. Controleer tevens routewissels en deployment-base-path. HTTP-statuscodes worden tegen een productie-equivalente statische server én na deployment gecontroleerd | Testresultaten en build-/HTTP-controles |
| NFR-SEO-002 | Meet mobiele prestaties voor homepage, huisje, foto’s en reserveren met vastgelegde toolversie en meetinstellingen. Streef voor gebruikersdata naar LCP ≤2,5s, INP ≤200ms en CLS ≤0,1 op het 75e percentiel. Zonder voldoende velddata worden beschikbare labmetingen gerapporteerd als labmetingen, met concrete verbeterpunten; claim geen geslaagde INP-veldmeting op basis van Lighthouse | Meetrapport, lab/veld expliciet onderscheiden |
| NFR-SEO-003 | Structured data wordt gecontroleerd met een Schema.org-validator en, waar van toepassing, Google Rich Results Test. Geldige Schema.org-data betekent niet automatisch geschiktheid voor Google VacationRental-rich-results; daarvoor gelden aanvullende deelnamevoorwaarden | Validatierapport en vastgelegde beperkingen |

## Acceptatiechecklist

- [x] Alle acht routes voldoen aan de metadata-, inhouds- en linkeisen in de initiële HTML.
- [x] Canonicals, sitemap en robots.txt zijn gegenereerd uit consistente productiegegevens.
- [x] Op de lokale statische server geven geldige directe routes 200 en onbekende routes 404; queryvarianten verwijzen naar de voorkeurs-URL. Ook onder `/preview/` gecontroleerd.
- [ ] Dezelfde statuscodes en canonicals na deployment op de publieke hosting controleren.
- [x] Lokale informatie en JSON-LD komen overeen met de website; verhuurder en park zijn correct onderscheiden.
- [x] Afbeeldingen, mobiele leesbaarheid en bestaande interacties zijn gecontroleerd.
- [x] Automatische tests, productiebuild, lokale metadata-/Schema.org-validatie en mobiele labmetingen zijn vastgelegd.
- [ ] Externe Schema.org-/Google-validatie op de gepubliceerde URL vastleggen.
- [x] Search Console-handleiding is aanwezig; eventuele externe configuratie is afzonderlijk als uitgevoerd of open gerapporteerd.

## Afbakening

Geen betaalde advertenties, backlinkcampagnes, externe accountregistraties, extra taalversies of automatische boekingsfeeds. Geen gefingeerde reviewsterren en geen garantie op ranking, indexatie of rich results. De bestaande meta-keywords-eis uit FR-TC-003 wordt voor SEO opgevolgd door deze requirement.

## Traceability

- FR-SEO-001, FR-SEO-006–008, FR-SEO-010–012 → US-108.
- FR-SEO-002–005, FR-SEO-009, FR-SEO-013–014, NFR-SEO-001–003 → US-109.
- Aanvulling op [navigatie](01-navigation.md), [Nederlandse content](09-template-cleanup.md), [toegankelijkheid](11-accessibility.md), [GitHub Pages-deployment](12-github-pages-deployment.md) en [fotopagina](18-fotos-pagina.md).

## Bronnen

Geraadpleegd op 22 oktober 2026:

- [Google SEO Starter Guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide)
- [JavaScript SEO basics](https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics)
- [Sitemaps bouwen en indienen](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap)
- [Canonical URL’s](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls)
- [Web Vitals](https://web.dev/articles/vitals)
- [Google VacationRental: voorwaarden en structured data](https://developers.google.com/search/docs/appearance/structured-data/vacation-rental)


## Implementatie en bewijs — 22 oktober 2026

- [Beheerhandleiding](seo-beheer.md): build, publicatiecontrole, schema, afbeeldingen, lettertypen, Search Console en reproduceerbare metingen.
- [Mobiele meting](../reports/seo/mobile-summary.md): Lighthouse 13.5.0, Chrome 156.0.8078.48, mobile simulated throttling, vier routes. SEO en accessibility alle vier 100; performance 82–91. LCP in deze labrun 3,30–4,67 seconden: boven de veldstreefwaarde, daarom geen claim dat Core Web Vitals op productie al slagen. CLS 0,000–0,006; geen INP-veldmeting beschikbaar.
- `npm test -- --reporter=dot`: 9 testbestanden, 66 tests geslaagd.
- `npm run test:seo`: 4 checks geslaagd, inclusief alle acht statische routes, lokale Schema.org-typen/domeinen/ranges, negatieve schematests en HTTP 200/301/404. Dezelfde suite slaagt voor een `/preview/`-build.
- Browsercontrole op 402×874: alle acht routes met en zonder JavaScript, actieve navigatie, geen horizontale overloop, clientmetadata/JSON-LD-vervanging en scrollreset. Visuele screenshots voor Home, huisje, foto’s en reserveren vastgelegd; dit is geen fysieke iPhone-test.
- Origins, paden en metadata komen uit `src/config/site.ts` en `src/config/seo.ts`. De productiebuild bevat één HTML-document per route en een aparte niet-indexeerbare 404; de workflow behoudt die bestanden.
- WebP-varianten, gereserveerde afbeeldingsafmetingen, lazy loading, gerichte hero-preloads, lokale Inter/Poppins-fonts en een gecorrigeerde koppenhiërarchie beperken laadtijd en layoutverschuivingen.

De automatische goedkeuringscontrole weigerde het uploaden van volledige HTML naar de externe validator wegens mogelijk aanwezige contactgegevens. Er is geen HTML geüpload. Als veilig alternatief valideert de testsuite lokaal tegen de gedownloade officiële Schema.org-vocabulaire. De externe Google-/Schema.org-controle op de publieke URL en Search Console-acties staan expliciet open tot na publicatie; er is niet gedeployed en er zijn geen externe accounts gewijzigd.
