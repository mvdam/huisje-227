import { useState, useEffect } from "react";
import { NavLink } from "react-router-dom";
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
        <NavLink
          to="/"
          className="site-logo"
          onClick={() => setMenuOpen(false)}
        >
          <img src={publicAsset("images/branding/logo.png")} alt={SITE_NAME} width="880" height="440" />
        </NavLink>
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
                <NavLink
                  to={to}
                  end={to === "/"}
                  onClick={() => setMenuOpen(false)}
                  className={({ isActive }) => (isActive ? "active" : "")}
                >
                  {label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
