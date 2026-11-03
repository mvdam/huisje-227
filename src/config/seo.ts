import { publicAssetUrl } from "../utils/publicAsset";
import { SITE_AUTHOR, SITE_EMAIL, SITE_NAME, SITE_PHONES, SITE_URL } from "./site";

const DEFAULT_METADATA = {
  title: SITE_NAME,
  description: "Vakantiehuis 227 op Capfun De Bongerd in Tuitjenhorn, Noord-Holland.",
};

export const ROUTE_METADATA: Record<string, typeof DEFAULT_METADATA> = {
  "/": {
    title: `${SITE_NAME} | Vakantiehuis in Tuitjenhorn`,
    description:
      "Ontdek vakantiehuis 227 op Capfun De Bongerd: een comfortabel huisje met zonnige tuin en volop voorzieningen voor gezinnen.",
  },
  "/het-huisje": {
    title: `Het huisje | ${SITE_NAME}`,
    description:
      "Bekijk de slaapkamers, woonkamer, keuken, tuin en voorzieningen van vakantiehuis 227 op Capfun De Bongerd.",
  },
  "/aankomst-vertrek": {
    title: `Aankomst & vertrek | ${SITE_NAME}`,
    description:
      "Praktische informatie over aankomst, vertrek, linnengoed, wifi en voorzieningen bij vakantiehuis 227.",
  },
  "/tarieven": {
    title: `Tarieven & voorwaarden | ${SITE_NAME}`,
    description:
      "Lees de prijs, borg, betaalvoorwaarden en verhuurvoorwaarden van vakantiehuis 227 op Capfun De Bongerd.",
  },
  "/het-park": {
    title: `Het park | ${SITE_NAME}`,
    description:
      "Ontdek de zwembaden, speeltuinen, restaurants en andere voorzieningen van vakantiepark Capfun De Bongerd.",
  },
  "/fotos": {
    title: `Foto’s | ${SITE_NAME}`,
    description: "Bekijk alle foto’s van vakantiehuis 227, de tuin en vakantiepark Capfun De Bongerd.",
  },
  "/contact": {
    title: `Contact | ${SITE_NAME}`,
    description:
      "Neem contact op over vakantiehuis 227 op Capfun De Bongerd in Tuitjenhorn.",
  },
  "/reserveren": {
    title: `Reserveren | ${SITE_NAME}`,
    description:
      "Bekijk de beschikbaarheid en contactmogelijkheden voor vakantiehuis 227 op Capfun De Bongerd.",
  },
};

const HERO_IMAGES: Record<string, string> = {
  "/": "images/hero_4.jpg", "/het-huisje": "images/slider/slider-4.jpeg",
  "/aankomst-vertrek": "images/slider/slider-12.jpeg", "/tarieven": "images/slider/slider-1.jpeg",
  "/het-park": "images/slider/slider-25.jpeg", "/contact": "images/slider/slider-2.jpeg",
  "/reserveren": "images/slider/slider-3.jpeg",
};
export const PUBLIC_ROUTES = Object.keys(ROUTE_METADATA);
export function normalizedPath(path: string): string {
  const clean = path.split(/[?#]/)[0].replace(/\/+$/, "");
  return clean || "/";
}
export function routeHref(path: string): string {
  const clean = normalizedPath(path);
  return clean === "/" ? "/" : `${clean}/`;
}
export function canonicalUrl(path: string, base = import.meta.env.BASE_URL): string {
  return `${SITE_URL}${base.replace(/\/$/, "")}${routeHref(path)}`;
}
export function routeMetadata(path: string) {
  return ROUTE_METADATA[normalizedPath(path)] ?? {
    title: `Pagina niet gevonden | ${SITE_NAME}`,
    description: DEFAULT_METADATA.description,
  };
}
export function structuredData(path: string, base = import.meta.env.BASE_URL) {
  const clean = normalizedPath(path);
  if (!PUBLIC_ROUTES.includes(clean)) return null;
  const home = canonicalUrl("/", base);
  const url = canonicalUrl(clean, base);
  return {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "WebSite", "@id": `${home}#website`, url: home, name: SITE_NAME, inLanguage: "nl-NL" },
      {
        "@type": "VacationRental", "@id": `${home}#accommodation`,
        name: "Vakantiehuis 227 op Capfun De Bongerd", url: canonicalUrl("/het-huisje", base),
        description: "Particulier vakantiehuis met twee slaapkamers en tuin op vakantiepark Capfun De Bongerd in Tuitjenhorn.",
        image: `${SITE_URL}${base}images/slider/slider-2.jpeg`,
        address: { "@type": "PostalAddress", streetAddress: "Bongerdlaan 3, locatienr. 227", postalCode: "1747 CA", addressLocality: "Tuitjenhorn", addressRegion: "Noord-Holland", addressCountry: "NL" },
        containsPlace: { "@type": "Accommodation", numberOfBedrooms: 2, numberOfBathroomsTotal: 1 },
        // This is the private owner contact, not park reception.
        telephone: SITE_PHONES.martin.international, email: SITE_EMAIL,
      },
      { "@type": "WebPage", "@id": `${url}#webpage`, url, name: routeMetadata(clean).title,
        description: routeMetadata(clean).description, inLanguage: "nl-NL",
        isPartOf: { "@id": `${home}#website` }, about: { "@id": `${home}#accommodation` },
        ...(clean !== "/" ? { breadcrumb: { "@id": `${url}#breadcrumbs` } } : {}),
      },
      ...(clean === "/" ? [] : [{ "@type": "BreadcrumbList", "@id": `${url}#breadcrumbs`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: home },
          { "@type": "ListItem", position: 2, name: routeMetadata(clean).title.split(" | ")[0], item: url },
        ],
      }]),
    ],
  };
}

/** Shared by client navigation and the static production renderer. */
export function applyRouteMetadata(doc: Document, path: string, base = import.meta.env.BASE_URL) {
  const metadata = routeMetadata(path);
  const known = PUBLIC_ROUTES.includes(normalizedPath(path));
  doc.title = metadata.title;
  doc.head.querySelectorAll('link[data-hero-preload]').forEach((element) => element.remove());
  const hero = HERO_IMAGES[normalizedPath(path)];
  if (hero) {
    for (const mobile of [false, true]) {
      const preload = doc.createElement("link"); preload.rel = "preload"; preload.as = "image";
      preload.setAttribute("fetchpriority", "high");
      preload.media = mobile ? "(max-width: 768px)" : "(min-width: 769px)";
      preload.dataset.heroPreload = "true"; preload.href = publicAssetUrl(hero, mobile ? 960 : 1600).slice(4, -1);
      doc.head.appendChild(preload);
    }
  }
  function meta(attribute: "name" | "property", key: string, content: string) {
    const existing = [...doc.head.querySelectorAll<HTMLMetaElement>(`meta[${attribute}="${key}"]`)];
    const element = existing.shift() ?? doc.createElement("meta");
    existing.forEach((duplicate) => duplicate.remove());
    element.setAttribute(attribute, key);
    element.content = content;
    doc.head.appendChild(element);
  }
  const url = canonicalUrl(path, base);
  const image = `${SITE_URL}${base}images/branding/social-preview.png`;
  meta("name", "description", metadata.description);
  meta("name", "author", SITE_AUTHOR);
  meta("name", "robots", known ? "index,follow" : "noindex,follow");
  for (const [key, value] of Object.entries({
    "og:type": "website", "og:locale": "nl_NL", "og:site_name": SITE_NAME,
    "og:title": metadata.title, "og:description": metadata.description, "og:url": url,
    "og:image": image, "og:image:alt": `${SITE_NAME} — huisje 227`, "og:image:width": "1200", "og:image:height": "630",
  })) meta("property", key, value);
  for (const [key, value] of Object.entries({
    "twitter:card": "summary_large_image", "twitter:title": metadata.title,
    "twitter:description": metadata.description, "twitter:image": image,
    "twitter:image:alt": `${SITE_NAME} — huisje 227`,
  })) meta("name", key, value);
  doc.head.querySelectorAll('link[rel="canonical"]').forEach((element) => element.remove());
  if (known) {
    const canonical = doc.createElement("link"); canonical.rel = "canonical"; canonical.href = url;
    doc.head.appendChild(canonical);
  }
  doc.head.querySelectorAll('script[data-site-schema]').forEach((element) => element.remove());
  const data = structuredData(path, base);
  if (data) {
    const script = doc.createElement("script"); script.type = "application/ld+json";
    script.dataset.siteSchema = "true";
    script.textContent = JSON.stringify(data).replace(/</g, "\\u003c");
    doc.head.appendChild(script);
  }
}
