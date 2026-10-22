import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom";
import { SiteContent } from "./App";
export { applyRouteMetadata, canonicalUrl, PUBLIC_ROUTES } from "./config/seo";

export function render(path: string) {
  return renderToString(<StaticRouter location={path} basename={import.meta.env.BASE_URL}><SiteContent /></StaticRouter>);
}
