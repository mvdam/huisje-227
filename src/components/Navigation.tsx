import OptimizedImage from "./OptimizedImage";
import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { routeHref, normalizedPath } from "../config/seo";
import { SITE_NAME } from "../config/site";
import { publicAsset } from "../utils/publicAsset";
import "./Navigation.css";

const navItems = [
  { to: "/", label: "Home" },
  { to: "/het-huisje", label: "Het huisje" },
  { to: "/aankomst-vertrek", label: "Aankomst & Vertrek" },
  { to: "/tarieven", label: "Tarieven & Voorwaarden" },
  { to: "/het-park", label: "Het Park" },
  { to: "/fotos", label: "Foto’s" },
  { to: "/reserveren", label: "Reserveren" },
  { to: "/contact", label: "Contact" },
];

export default function Navigation() {
  const currentPath = normalizedPath(useLocation().pathname);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 200);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Escape" && menuOpen) {
      setMenuOpen(false);
    }
  };

  return (
    <header className={`site-header${scrolled ? " scrolled" : ""}`}>
      <div className="header-inner">
        <Link
          to="/"
          className="site-logo"
          onClick={() => setMenuOpen(false)}
        >
          <OptimizedImage loading="eager" sizes="200px" src={publicAsset("images/branding/logo.png")} alt={SITE_NAME} width="880" height="440" />
        </Link>
        <button
          className="menu-toggle"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label="Navigatiemenu"
          aria-expanded={menuOpen}
          aria-controls="main-nav"
        >
          <span className="hamburger-bar" />
          <span className="hamburger-bar" />
          <span className="hamburger-bar" />
        </button>
        <nav
          id="main-nav"
          className={`site-nav${menuOpen ? " open" : ""}`}
          aria-label="Hoofdnavigatie"
          onKeyDown={handleNavKeyDown}
        >
          <ul>
            {navItems.map(({ to, label }) => (
              <li key={to}>
                <Link
                  to={routeHref(to)}
                  onClick={() => setMenuOpen(false)}
                  className={currentPath === to ? "active" : ""}
                  aria-current={currentPath === to ? "page" : undefined}
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
