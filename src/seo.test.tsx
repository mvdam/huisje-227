import { fireEvent, render, screen } from "@testing-library/react";
import { Link, MemoryRouter } from "react-router-dom";
import RouteMetadata from "./components/RouteMetadata";
import { applyRouteMetadata, canonicalUrl, PUBLIC_ROUTES, structuredData } from "./config/seo";

test("route metadata updates without stale schema/canonicals and ignores query parameters", () => {
  render(<MemoryRouter initialEntries={["/reserveren/?aankomst=2027-07-17#form"]}>
    <RouteMetadata />
    <Link to="/fotos/">Foto’s openen</Link>
    <Link to="/bestaat-niet/">Onbekend openen</Link>
  </MemoryRouter>);
  expect(document.querySelector('link[rel="canonical"]')).toHaveAttribute("href", canonicalUrl("/reserveren/"));
  fireEvent.click(screen.getByText("Foto’s openen"));
  expect(document.title).toContain("Foto’s");
  expect(document.querySelectorAll('script[data-site-schema]')).toHaveLength(1);
  expect(document.querySelector('script[data-site-schema]')).toHaveTextContent(canonicalUrl("/fotos/"));
  expect(document.querySelector('meta[name="twitter:title"]')).toHaveAttribute("content", document.title);
  expect(document.querySelectorAll('link[rel="canonical"]')).toHaveLength(1);
  fireEvent.click(screen.getByText("Onbekend openen"));
  expect(document.querySelector('meta[name="robots"]')).toHaveAttribute("content", "noindex,follow");
  expect(document.querySelector('link[rel="canonical"]')).toBeNull();
  expect(document.querySelector('script[data-site-schema]')).toBeNull();
});

test("base paths and trailing slashes are shared by every metadata/schema URL", () => {
  for (const path of PUBLIC_ROUTES) {
    applyRouteMetadata(document, `${path}?aankomst=2027-07-17`, "/preview/");
    const url = canonicalUrl(path, "/preview/");
    expect(document.querySelector('link[rel="canonical"]')).toHaveAttribute("href", url);
    expect(document.querySelector('meta[property="og:url"]')).toHaveAttribute("content", url);
    expect(document.querySelector('meta[property="og:image"]')?.getAttribute("content")).toContain("/preview/images/");
    const graph = structuredData(path, "/preview/")!["@graph"];
    expect(graph.every(item => item["@id"].startsWith("https://www.vakantieopdebongerd.nl/preview/"))).toBe(true);
  }
});
