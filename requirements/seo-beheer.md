# SEO bouwen, controleren en publiceren

## Productiebuild

Gebruik Node.js 24 en `npm ci`. `npm run build` maakt eerst de Vite-assets en rendert vervolgens de acht routes vanuit dezelfde React-componenten naar `dist/<route>/index.html`. De build schrijft ook een aparte `404.html` met `noindex,follow`, `sitemap.xml` en `robots.txt`. JavaScript activeert de bestaande formulieren, galerijen en navigatie; de hoofdinhoud is al beschikbaar zonder JavaScript.

- Paginatitels, descriptions, publieke routepaden, canonicals en JSON-LD staan in [src/config/seo.ts](../src/config/seo.ts). [site.ts](../src/config/site.ts) bevat de publieke origin en contactconfiguratie.
- De voorkeurs-URL eindigt op `/`; datums, gastaantallen en fragmenten staan nooit in canonicals of de sitemap. React accepteert ook bestaande links zonder afsluitende slash. De statische preview redirect die naar de directory-URL.
- `VITE_BASE_PATH=/preview/ npm run build` ondersteunt hosting onder een subpad; gebruik dezelfde variabele bij de controles. De rootbuild voor het eigen domein gebruikt `/`.
- De Pages-workflow publiceert de gegenereerde directory-indexen en overschrijft `404.html` niet meer met de homepage. De website heeft geen backend nodig.
- De sitemap krijgt geen verzonnen `lastmod`. Alleen echte inhoudsdatums mogen later worden toegevoegd.

## Controles voor publicatie

```sh
npm test
npm run build
npm run test:seo
npm run serve
```

`test:seo` controleert alle gegenereerde pagina’s zonder JavaScript, unieke metadata, één H1, interne links, afbeeldingsvarianten, canonicals, sitemap, robots en JSON-LD. Een tijdelijke lokale statische server controleert HTTP 200, slash-redirects en een echte 404, ook met datum-/gastparameters. Dezelfde controle draait vóór artifact-upload in GitHub Actions. `npm test` controleert daarnaast metadatawijzigingen bij clientnavigatie en bestaande interacties.

De JSON-LD-validator werkt lokaal met een compacte snapshot van de officiële Schema.org-vocabulaire: typen, overerving, properties, domeinen, ranges en verwijzingen worden gecontroleerd. De herkomst en downloadatum staan in [schema-vocabulary.json](../scripts/data/schema-vocabulary.json). De website-HTML hoeft daarvoor niet naar een externe dienst.

Bij nieuwe schematypen kan de vocabulaire worden bijgewerkt door de openbare bron `https://schema.org/version/latest/schemaorg-current-https.jsonld` te downloaden en vervolgens `node scripts/update-schema-vocabulary.mjs /pad/naar/download.jsonld` uit te voeren. Deze utility leest uitsluitend lokaal; er worden geen websitegegevens geüpload.

## Afbeeldingen en lettertypen

De originelen blijven intact. `public/images/optimized` bevat WebP-varianten met maximaal 480, 960 en 1600 pixels breed, zonder opschalen. Het manifest in `src/data/image-variants.json` levert correcte afmetingen en `srcset`. Hoofdachtergronden krijgen een gerichte preload met hoge prioriteit en een kleinere variant op mobiel. Foto’s buiten beeld worden lazy geladen; de zichtbare foto op de fotopagina wordt direct geladen. Logo’s hebben eveneens WebP-varianten.

Na het wijzigen van foto’s: voer `npm run images:optimize` uit en commit de varianten en het manifest. Deze optionele beheerstap vereist ImageMagick 7 (`magick`); een normale build/CI heeft ImageMagick niet nodig. Nieuwe bestanden zonder varianten blijven als origineel bruikbaar in de mapgestuurde fotopagina. Inter en Poppins worden lokaal geleverd met hun SIL Open Font Licenses in `public/fonts`.

## Mobiele labmeting

```sh
CHROME_PATH="/pad/naar/chrome" npm run audit:seo
```

Op macOS gebruikt de utility standaard de geïnstalleerde Google Chrome. Het script start een tijdelijk profiel en een lokale server, controleert alle acht routes met en zonder JavaScript op 402×874 en meet Home, Het huisje, Foto’s en Reserveren met Lighthouse mobile. Ruwe JSON en screenshots staan lokaal in `reports/seo`; het beknopte meetrapport wordt behouden in [mobile-summary.md](../reports/seo/mobile-summary.md).

De instellingen en tool-/browserversies staan in het rapport. Dit zijn lokale labmetingen met gesimuleerde throttling, geen veldmetingen. INP op het 75e percentiel vereist voldoende echte gebruikersdata. LCP/INP/CLS-streefwaarden zijn respectievelijk 2,5 s, 200 ms en 0,1. Scores kunnen variëren door machine, netwerk en productiehosting.

## Controles na deployment

Voer deze controles uit nadat deze versie daadwerkelijk gepubliceerd is:

1. Open alle acht routes rechtstreeks en refresh ze. Controleer met `curl -I` of DevTools dat de eindresponse HTTP 200 is; een onbekend pad moet 404 blijven. Een 301 naar de versie mét `/` is toegestaan.
2. Bekijk de paginabron zonder JavaScript: juiste H1/inhoud, precies één titel/description/canonical en één JSON-LD-grafiek. Controleer ook `/reserveren/?aankomst=2027-07-17`: dezelfde canonical als `/reserveren/`.
3. Open `/sitemap.xml` en `/robots.txt`, volg de interne links en controleer de deelafbeelding, mobiele layout en formulieren.
4. Controleer de publieke URL met [Schema.org Validator](https://validator.schema.org/). Gebruik waar passend [Google Rich Results Test](https://search.google.com/test/rich-results) voor ondersteunde onderdelen zoals breadcrumbs. Schema.org-validiteit betekent geen gegarandeerd Google-rich-result. Google VacationRental-resultaten vereisen aanvullende deelnamevoorwaarden en velden; onbekende coördinaten, ratings en beschikbaarheid worden niet verzonnen om zo’n test te laten slagen.
5. Leg de live statuscodes en externe resultaten apart vast. De lokale controles bewijzen niet dat de hostingconfiguratie op productie al is bijgewerkt.

## Google Search Console

Externe accountacties worden door de eigenaar uitgevoerd of pas met expliciete opdracht en toegang.

1. Open [Google Search Console](https://search.google.com/search-console) met het account van de eigenaar. Voeg een domeinproperty voor `vakantieopdebongerd.nl` toe (of een URL-prefixproperty voor de exacte HTTPS-origin).
2. Bij een domeinproperty: plaats het door Google opgegeven TXT-record bij de DNS-provider en voltooi de verificatie. Bij een URL-prefixproperty: gebruik de door Google aangeboden verificatiemethode. Zet geen tokens of accountgegevens in algemene documentatie.
3. Dien `https://www.vakantieopdebongerd.nl/sitemap.xml` in onder Sitemaps. Controleer dat de sitemap met succes is opgehaald.
4. Gebruik URL-inspectie voor Home, huisje, foto’s en reserveren. Controleer de door Google gekozen canonical, toegestane indexatie, weergegeven inhoud en mobiele bruikbaarheid. Vraag waar nodig indexatie aan; opname of ranking wordt niet gegarandeerd.
5. Controleer periodiek Pagina-indexering en Core Web Vitals. Vergelijk beschikbare velddata met de lokale labmetingen en pak concrete meldingen aan.

## Bronnen

- [Google: JavaScript SEO](https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics)
- [Google: sitemaps](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap)
- [Schema.org VacationRental](https://schema.org/VacationRental)
- [Google: VacationRental-voorwaarden](https://developers.google.com/search/docs/appearance/structured-data/vacation-rental)
- [Lighthouse-scores en variatie](https://developer.chrome.com/docs/lighthouse/performance/performance-scoring)
- [GitHub Pages: eigen 404](https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-custom-404-page-for-your-github-pages-site)
