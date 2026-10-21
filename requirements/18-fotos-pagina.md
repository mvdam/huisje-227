# Feature Area: Foto’s

## Status

Geïmplementeerd: een aparte fotopagina op `/fotos` met een mapgestuurde slider. De bestaande fotogalerij op de homepage blijft beschikbaar.

## User Story

[US-107: Alle foto’s bekijken op een aparte fotopagina](user-stories/US-107-fotos-pagina.md).

## Functionele requirements

| ID | Requirement | Bron |
| --- | --- | --- |
| FR-PHOTO-001 | De website krijgt een pagina op `/fotos` met de Nederlandse titel “Foto’s”, breadcrumb Home > Foto’s, passende paginametadata en de bestaande gedeelde header en footer | US-107 |
| FR-PHOTO-002 | De pagina bevat een fotoslider met alle fotobestanden rechtstreeks in `public/images/slider`. Deze map is de centrale bron; er komt geen tweede handmatig bijgehouden lijst met bestandsnamen of vast fotoaantal | [Fotomap](../public/images/slider) |
| FR-PHOTO-003 | De fotolijst wordt bij het bouwen uit de map samengesteld. Foto’s toevoegen, vervangen of verwijderen en opnieuw bouwen/publiceren werkt de slider bij zonder componentcode te wijzigen. Ondersteunde fotoformaten zijn `.jpg`, `.jpeg`, `.png`, `.webp` en `.avif`, hoofdletterongevoelig; andere bestanden worden genegeerd | US-107 |
| FR-PHOTO-004 | Foto’s verschijnen één keer, in natuurlijke bestandsnaamvolgorde (`slider-2` vóór `slider-10`). De huidige map bevat 33 foto’s; dit aantal is een uitgangssituatie, geen vaste limiet | US-107 |
| FR-PHOTO-005 | De slider toont één hoofdfoto tegelijk, met duidelijk zichtbare knoppen “Vorige foto” en “Volgende foto” en een teller “Foto X van Y”. Navigatie loopt rond van de laatste naar de eerste foto en andersom. Er is geen verplichte automatische wisseling | US-107 |
| FR-PHOTO-006 | De slider is bruikbaar op telefoon, tablet en desktop: foto’s worden volledig en zonder vervorming weergegeven, passen binnen de beschikbare breedte en veroorzaken geen horizontale pagina-overloop. Op touchscreens kan ook met horizontaal vegen worden genavigeerd | US-107 |
| FR-PHOTO-007 | Bediening is mogelijk met toetsenbord en zichtbare focus; wanneer de focus in de slider staat, bedienen de linker- en rechterpijltoets de foto’s. Knoppen hebben Nederlandse toegankelijke namen en op mobiel minimaal 44×44px aanraakruimte. De actieve fototeller wordt toegankelijk aangekondigd; reduced-motionvoorkeuren worden gerespecteerd | [Toegankelijkheid](11-accessibility.md) |
| FR-PHOTO-008 | Elke foto heeft een beschrijvende Nederlandse alternatieve tekst die overeenkomt met het werkelijke beeld. Bestaande gecontroleerde galerijbeschrijvingen worden waar mogelijk hergebruikt. Beschrijvingen mogen als metadata worden beheerd, maar bepalen niet welke bestanden in de slider verschijnen | US-107 |
| FR-PHOTO-009 | De desktop- en mobiele hoofdnavigatie krijgen een link “Foto’s” naar `/fotos`, met de bestaande actieve-pagina-indicatie. De fotosectie op de homepage bevat een zichtbare link “Bekijk alle foto’s” naar `/fotos`. De route is ook rechtstreeks te openen en te verversen binnen de bestaande GitHub Pages-routing | [Navigatie](01-navigation.md), [Deployment](12-github-pages-deployment.md) |
| FR-PHOTO-010 | Bij een lege map verschijnt een duidelijke Nederlandse melding zonder onbruikbare sliderknoppen. Bij één foto staat de teller op 1 van 1 en zijn navigatieknoppen verborgen of uitgeschakeld. Een mislukte afbeelding toont een begrijpelijke melding en blokkeert navigatie naar andere foto’s niet | US-107 |

## Acceptatie en verificatie

Automatische tests controleren de volledige mapinhoud, natuurlijke volgorde, navigatie en teller, toetsenbordbediening, lege/enkele foto, laadfouten en de nieuwe navigatielink. Een visuele controle op telefoon en desktop verifieert de fotoweergave en de bediening. Verwijzingen naar lokale afbeeldingen moeten ook met de bestaande public-base-URL-afhandeling werken.

## Implementatie en verificatiestatus

- `vite.config.ts` leest ondersteunde fotobestanden uit de map en levert een gesorteerde lijst aan `src/data/photos.ts`. De bestaande Nederlandse fotobeschrijvingen worden met de homepage gedeeld.
- `src/pages/Fotos.tsx` en `src/components/PhotoSlider.tsx` verzorgen weergave en bediening. Geen autoplay of animaties: reduced motion wordt daardoor gerespecteerd.
- `src/photos.test.tsx` controleert de mapinhoud, volgorde, ronde navigatie, teller, toetsenbord en touch, lege/enkele foto, laadfouten, route, metadata en mobiele menulink.
- Visuele browsercontrole op mobiel en desktop staat nog open: in deze omgeving is geen browserverbinding beschikbaar. De responsive CSS en productiebuild zijn wel gecontroleerd.

## Traceability

FR-PHOTO-001–010 → [US-107](user-stories/US-107-fotos-pagina.md). Uitbreiding op [FR-001/FR-002](01-navigation.md); gerelateerd aan de bestaande homepagegalerij [US-015](user-stories/US-015-photo-gallery.md).
