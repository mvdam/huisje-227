# Vakantie op de Bongerd

Website voor vakantiehuis 227 op vakantiepark Capfun De Bongerd.

Publieke website: [www.vakantieopdebongerd.nl](https://www.vakantieopdebongerd.nl)

Vibe coded using Github Copilot Agents:

- Project Manager with subagents:
  - Requirement Engineer
  - React Engineer
  - Secure Code Reviewer
  - QA Engineer

De React-app gebruikt Vite en Vitest, wordt met GitHub Actions gebouwd en via GitHub Pages gepubliceerd.

## Reserveringen bijwerken

Beheer beschikbaarheid in `website-content/reservations.json`. Onder `years` staat per jaar een seizoen en een lijst gereserveerde periodes, bijvoorbeeld:

```json
{
  "years": {
    "2026": {
      "seasonStart": "2026-04-01",
      "seasonEnd": "2026-10-01",
      "reservedPeriods": [
        { "start": "2026-07-01", "end": "2026-07-08" }
      ]
    }
  }
}
```

Dit is een voorbeeld van de structuur; behoud de bevestigde datums in het bestand. Gebruik datums in `YYYY-MM-DD`-notatie. De einddatum is exclusief: vertrek op die dag maakt die dag beschikbaar voor een volgende aankomst. Voeg een nieuw jaar pas toe wanneer het seizoen en de reserveringen bekend zijn; een lege lijst betekent dat er in dat seizoen geen reserveringen zijn. Een ontbrekend jaar betekent dat beschikbaarheid onbekend is.

Het jaaroverzicht en de controle van aankomst en vertrek gebruiken hetzelfde JSON-bestand. De JSON wordt bij het bouwen ingelezen. Publiceer wijzigingen via de normale GitHub Actions-build en GitHub Pages-deployment; alleen het bronbestand aanpassen verandert de reeds gepubliceerde website nog niet. `website-content/reservations.md` blijft ruimte voor redactionele notities en wordt niet als beschikbaarheidsbron gebruikt.

## Huurprijs bijwerken

Stel de prijs in via `website-content/pricing.json`: `weeklyRate` is de hoogseizoenprijs (nu €1500 per week), `offPeakMultiplier` is het aandeel daarbuiten (0.75, dus €1125 per week) en `currency` is `EUR`. De tarievenpagina, de reserveringsberekening en WhatsApp-aanvraag gebruiken dezelfde bron.

Onder `schoolHolidays` staan kerst-, voorjaars-, mei-, zomer- en herfstvakantie, gecombineerd voor Noord, Midden en Zuid. De bron is de [officiële schoolvakantieregeling en adviesdata](https://zoek.officielebekendmakingen.nl/stcrt-2024-19237.html), aangevuld met de [Rijksoverheid-overzichten](https://www.rijksoverheid.nl/themas/onderwijs/schoolvakanties/overzicht-schoolvakanties-per-schooljaar/overzicht-schoolvakanties-2026-2027). Voor voorjaar/herfst volgen we de gepubliceerde adviesdata. De facultatieve extra meivakantieweek, schoolspecifieke afwijkingen en losse feestdagen zijn niet automatisch hoogseizoen.

`start` is inclusief; `end` is exclusief. De huurprijs wordt per kalendernacht berekend; overlappende vakanties tellen niet dubbel. Bij een verblijf over een tariefgrens worden beide tarieven gecombineerd; alleen het uiteindelijke bedrag wordt op centen afgerond. Borg en optionele eindschoonmaak vallen buiten de huurprijs.

`holidayCalendar.validFrom` en `validUntil` begrenzen de periode waarvoor alle vakantiegegevens gecontroleerd zijn: momenteel 1 januari 2026 tot 2 september 2030 (exclusief). Buiten deze dekking toont het formulier geen totaal. Voeg officiële periodes toe en verleng de dekking voordat je verdere seizoenen publiceert; raad ontbrekende herfst-/kerstvakanties van 2030 niet. Wijzigingen worden zichtbaar na bouwen en publiceren.

## Formulieren via WhatsApp

Contact- en reserveringsformulieren openen een voorbereid bericht aan Martin via WhatsApp. Het centrale ontvangernummer staat als `WHATSAPP_RECIPIENT` in `src/config/site.ts` (`31651190382`). De bezoeker controleert het bericht en drukt in WhatsApp op Verzenden. De website bevestigt geen verzending of boeking en wijzigt reserveringen niet automatisch. Contactgegevens blijven beschikbaar als alternatief. Er is geen backend of API-sleutel nodig.

## Fotopagina

De pagina `/fotos` toont alle foto’s rechtstreeks uit `public/images/slider`, in natuurlijke bestandsnaamvolgorde. Ondersteund: JPG/JPEG, PNG, WebP en AVIF (ook hoofdletterextensies). Voeg foto’s toe of verwijder ze in deze map en bouw/publiceer opnieuw; de nieuwe pagina heeft geen handmatige bestandslijst. Beschrijvende Nederlandse alt-teksten staan in `src/data/photos.ts` en worden gedeeld met de bestaande homepagegalerij. Geef nieuwe foto’s daar een passende beschrijving; de automatische bestandsdetectie werkt onafhankelijk van deze metadata.

## Logo en iconen

De gekozen identiteit is optie 2 met de mascotte en het chalet. `public/images/branding/logo.png` wordt gebruikt in header/footer; het bijpassende mascottehoofd staat in alle favicons en app-iconen. De deelafbeelding staat in `public/images/branding/social-preview.png`.

De bronbestanden en de gebruikte imagegen-prompt staan in `design/branding`. Exporteer na een bronwijziging de formaten met `swift scripts/export-branding.swift` en `python3 scripts/export-favicons.py` (de Swift-export vereist macOS/AppKit). Deze export is niet nodig voor een normale websitebuild: de openbare bestanden zijn al opgeslagen.


## SEO en statische pagina’s

`npm run build` maakt voor alle routes eigen HTML met inhoud, metadata en JSON-LD, plus `sitemap.xml`, `robots.txt` en een echte niet-indexeerbare foutpagina. `npm run test:seo` controleert de productie-output en HTTP-statuscodes; `npm run serve` biedt daarvoor een statische preview. `npm run audit:seo` gebruikt lokale Chrome voor mobiele browser-/Lighthouse-controles.

Zie [SEO-beheer en Search Console](requirements/seo-beheer.md) en het [mobiele meetrapport](reports/seo/mobile-summary.md). Routegegevens staan centraal in `src/config/seo.ts`. Na wijzigen van foto’s kan `npm run images:optimize` (ImageMagick 7) de meegeleverde WebP-varianten vernieuwen; normale builds hebben dit hulpmiddel niet nodig. Inter en Poppins worden vanaf de eigen website geladen.
