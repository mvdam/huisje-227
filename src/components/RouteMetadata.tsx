import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { applyRouteMetadata } from "../config/seo";

export default function RouteMetadata() {
  const { pathname } = useLocation();
  useEffect(() => { applyRouteMetadata(document, pathname); }, [pathname]);
  return null;
}
