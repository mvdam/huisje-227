import PhoneLink from "../components/PhoneLink";
import { SITE_EMAIL } from "../config/site";
import { useState, FormEvent } from "react";
import { Link } from "react-router-dom";
import WhatsAppHandoff from "../components/WhatsAppHandoff";
import { contactMessage, whatsappUrl, openWhatsApp } from "../utils/whatsapp";
import { heroBackground, publicAssetUrl } from "../utils/publicAsset";
import "./Contact.css";

export default function Contact() {
  const [preparedUrl, setPreparedUrl] = useState<string | null>(null);
  const [submitError, setSubmitError] = useState("");

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setPreparedUrl(null);
    setSubmitError("");
    if (!e.currentTarget.reportValidity()) {
      setSubmitError("Vul alle verplichte velden correct in.");
      return;
    }
    const url = whatsappUrl(contactMessage(new FormData(e.currentTarget)));
    setPreparedUrl(url);
    openWhatsApp(url);
  };

  return (
    <>
      {/* Hero */}
      <section
        className="contact-hero"
        style={{ ...heroBackground("images/slider/slider-2.jpeg"), }}
      >
        <div className="contact-hero-overlay" />
        <div className="contact-hero-content">
          <h1 className="contact-hero-heading">Contact</h1>
          <nav aria-label="Kruimelpad">
            <ol className="contact-breadcrumb">
              <li>
                <Link to="/">Home</Link>
              </li>
              <li className="contact-breadcrumb-separator" aria-hidden="true">
                &gt;
              </li>
              <li className="contact-breadcrumb-current" aria-current="page">
                Contact
              </li>
            </ol>
          </nav>
        </div>
      </section>

      {/* Contact Form + Details */}
      <section className="contact-section">
        <div className="contact-grid">
          <div className="contact-form">
            <h2>Stuur ons een bericht</h2>
            <p className="contact-notice">
              WhatsApp opent met je ingevulde bericht aan Martin. Controleer je
              bericht en druk in WhatsApp op Verzenden.
            </p>
            <form aria-label="Contactformulier" onSubmit={handleSubmit}
              onChange={() => { setPreparedUrl(null); setSubmitError(""); }}>
                <div className="contact-form-field">
                  <label htmlFor="contact-naam">Naam</label>
                  <input
                    type="text"
                    id="contact-naam"
                    name="naam"
                    placeholder="Uw naam"
                    required
                  />
                </div>
                <div className="contact-form-field">
                  <label htmlFor="contact-telefoon">Telefoon</label>
                  <input
                    type="tel"
                    id="contact-telefoon"
                    name="telefoon"
                    placeholder="Uw telefoonnummer (optioneel)"
                    aria-describedby="contact-telefoon-hint"
                  />
                  <small id="contact-telefoon-hint">Optioneel</small>
                </div>
                <div className="contact-form-field">
                  <label htmlFor="contact-email">E-mail</label>
                  <input
                    type="email"
                    id="contact-email"
                    name="email"
                    placeholder="Uw e-mailadres"
                    required
                  />
                </div>
                <div className="contact-form-field">
                  <label htmlFor="contact-bericht">Bericht</label>
                  <textarea
                    id="contact-bericht"
                    name="bericht"
                    placeholder="Uw bericht"
                    rows={6}
                    required
                  />
                </div>
                <button type="submit" className="contact-btn-primary">
                  Verstuur via WhatsApp
                </button>
            </form>
            {submitError && <p role="alert">{submitError}</p>}
            {preparedUrl && <WhatsAppHandoff url={preparedUrl} />}
          </div>

          <div className="contact-details">
            <h2>Contactgegevens</h2>
            <address>
              Capfun De Bongerd
              <br />
              Locatienr. 227
              <br />
              Bongerdlaan 3<br />
              1747 CA Tuitjenhorn
              <br />
              Noord-Holland
            </address>
            <ul className="contact-details-links">
              <li>
                Park: <PhoneLink contact="park" />
              </li>
              <li>
                Nikki: <PhoneLink contact="nikki" />
              </li>
              <li>
                Martin: <PhoneLink contact="martin" />
              </li>
              <li>
                E-mail:{" "}
                <a href={`mailto:${SITE_EMAIL}`}>{SITE_EMAIL}</a>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Map */}
      <section className="contact-map-section">
        <h2 className="contact-map-heading">Locatie</h2>
        <div className="contact-map-container">
          <iframe
            title="Locatie Capfun De Bongerd"
            src="https://www.openstreetmap.org/export/embed.html?bbox=4.7640%2C52.7313%2C4.7840%2C52.7413&layer=mapnik&marker=52.7363%2C4.7740"
            width="100%"
            height="400"
            style={{ border: 0, borderRadius: "15px" }}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </section>

      {/* CTA */}
      <section
        className="contact-cta"
        style={{ backgroundImage: publicAssetUrl("images/slider/slider-1.jpeg") }}
      >
        <div className="contact-cta-overlay" />
        <div className="contact-cta-inner">
          <h2>Wil je ook van ons huisje gebruik maken?</h2>
          <Link to="/reserveren/" className="contact-btn-primary">
            Reserveer nu!
          </Link>
        </div>
      </section>
    </>
  );
}
