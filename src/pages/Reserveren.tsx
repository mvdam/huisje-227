import PhoneLink from "../components/PhoneLink";
import { SITE_EMAIL } from "../config/site";
import { useState, FormEvent } from "react";
import { Link, useSearchParams } from "react-router-dom";
import {
  RESERVATIONS_BY_YEAR,
  RESERVATION_YEARS,
  getDefaultReservationYear,
  getReservationWeeks,
  toDateInputValue,
  ReservationSeason,
  getAvailabilityStatus,
  parseLocalDate,
} from "../data/reservations";
import WhatsAppHandoff from "../components/WhatsAppHandoff";
import { bookingMessage, whatsappUrl, openWhatsApp } from "../utils/whatsapp";
import { heroBackground, publicAssetUrl } from "../utils/publicAsset";
import "./Reserveren.css";
import { formatPrice, getStayPrice, FINAL_CLEANING_FEE } from "../data/pricing";

const MONTH_ABBR = [
  "jan",
  "feb",
  "mrt",
  "apr",
  "mei",
  "jun",
  "jul",
  "aug",
  "sep",
  "okt",
  "nov",
  "dec",
];


function isWeekBooked(
  season: ReservationSeason,
  weekStart: Date,
  weekEnd: Date,
): boolean {
  return season.reservedPeriods.some((period) => {
    const ps = parseLocalDate(period.start);
    const pe = parseLocalDate(period.end);
    return weekStart < pe && weekEnd > ps;
  });
}

function isWeekPast(weekEnd: Date): boolean {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return weekEnd <= today;
}


function formatDate(d: Date): string {
  return `${d.getDate()} ${MONTH_ABBR[d.getMonth()]}`;
}

export default function Reserveren() {
  const [searchParams] = useSearchParams();
  const [aankomst, setAankomst] = useState(searchParams.get("aankomst") || "");
  const [vertrek, setVertrek] = useState(searchParams.get("vertrek") || "");
  const [volwassenen, setVolwassenen] = useState(
    searchParams.get("volwassenen") || "2",
  );
  const [kinderen, setKinderen] = useState(searchParams.get("kinderen") || "0");
  const [baby, setBaby] = useState(searchParams.get("baby") || "0");
  const [finalCleaning, setFinalCleaning] = useState(false);
  const [preparedUrl, setPreparedUrl] = useState<string | null>(null);
  const [submitError, setSubmitError] = useState("");
  const visibleWeeksByYear = Object.fromEntries(
    RESERVATION_YEARS.map((year) => [
      year,
      getReservationWeeks(RESERVATIONS_BY_YEAR[year]).filter(
        (week) => !isWeekPast(week.end),
      ),
    ]),
  );
  const visibleYears = RESERVATION_YEARS.filter(
    (year) => visibleWeeksByYear[year].length > 0,
  );
  const [selectedYear, setSelectedYear] = useState(() =>
    getDefaultReservationYear(searchParams.get("aankomst") || "", visibleYears),
  );
  const displayedYear = visibleYears.includes(selectedYear)
    ? selectedYear
    : getDefaultReservationYear("", visibleYears);
  const season = RESERVATIONS_BY_YEAR[displayedYear];
  const stayPrice = getStayPrice(aankomst, vertrek, finalCleaning);
  const availabilityStatus = getAvailabilityStatus(aankomst, vertrek);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setPreparedUrl(null);
    setSubmitError("");
    if (!e.currentTarget.reportValidity()) {
      setSubmitError("Vul alle verplichte velden correct in.");
      return;
    }
    if (availabilityStatus !== "available" || !stayPrice) {
      setSubmitError(
        "Deze periode kan niet worden aangevraagd. Kies beschikbare datums met een huurprijs, of neem contact met ons op.",
      );
      return;
    }
    const url = whatsappUrl(
      bookingMessage(new FormData(e.currentTarget), stayPrice),
    );
    setPreparedUrl(url);
    openWhatsApp(url);
  };

  return (
    <>
      {/* Hero */}
      <section
        className="reserveren-hero"
        style={{
          ...heroBackground("images/slider/slider-3.jpeg"),
        }}
      >
        <div className="reserveren-hero-overlay" />
        <div className="reserveren-hero-content">
          <h1 className="reserveren-hero-heading">Reserveren</h1>
          <nav aria-label="Kruimelpad">
            <ol className="reserveren-breadcrumb">
              <li>
                <Link to="/">Home</Link>
              </li>
              <li
                className="reserveren-breadcrumb-separator"
                aria-hidden="true"
              >
                &gt;
              </li>
              <li className="reserveren-breadcrumb-current" aria-current="page">
                Reserveren
              </li>
            </ol>
          </nav>
        </div>
      </section>

      {/* Availability Overview */}
      <section className="reserveren-availability">
        <h2>Beschikbaarheid</h2>
        <p className="reserveren-availability-intro">
          Klik op een beschikbare periode om aankomst en vertrek automatisch in
          te vullen. Je kunt de datums daarna aanpassen in het formulier.
        </p>
        {season ? (
          <>
            <div className="reserveren-season-picker">
              <label htmlFor="reserveren-seizoen">Seizoen</label>
              <select
                id="reserveren-seizoen"
                value={displayedYear}
                onChange={(event) => setSelectedYear(event.target.value)}
              >
                {visibleYears.map((year) => (
                  <option key={year} value={year}>
                    {year}
                  </option>
                ))}
              </select>
            </div>
            <h3 className="reserveren-calendar-year">
              Seizoen {displayedYear}
            </h3>
            <div className="reserveren-calendar">
              {visibleWeeksByYear[displayedYear].map((week, i) => {
                const booked = isWeekBooked(season, week.start, week.end);
                const start = toDateInputValue(week.start);
                const end = toDateInputValue(week.end);
                const selected = aankomst === start && vertrek === end;
                return (
                  <button
                    type="button"
                    key={i}
                    disabled={booked}
                    aria-pressed={selected}
                    onClick={() => {
                      setPreparedUrl(null);
                      setSubmitError("");
                      setAankomst(start);
                      setVertrek(end);
                    }}
                    className={`week-block ${booked ? "booked" : "available"}${selected ? " selected" : ""}`}
                  >
                    {formatDate(week.start)} – {formatDate(week.end)}
                    <span className="week-block-label">
                      {booked
                        ? "bezet"
                        : selected
                          ? "geselecteerd"
                          : "Kies deze periode"}
                    </span>
                  </button>
                );
              })}
            </div>
          </>
        ) : (
          <p>
            Er zijn geen toekomstige periodes gepubliceerd. Neem contact met ons
            op.
          </p>
        )}
      </section>

      {/* Reservation Form + Details */}
      <section className="reserveren-section">
        <div className="reserveren-grid">
          <div className="reserveren-form">
            <h2>Boek ons huisje</h2>
            <p>
              Aankomst op zaterdag na 12:00. Vertrek op zaterdag voor 10:00.
            </p>
            <p className="reserveren-notice">
              WhatsApp opent met je aanvraag aan Martin. Controleer je bericht
              en druk in WhatsApp op Verzenden. Je boeking is pas definitief na
              onze bevestiging.
            </p>
            <form
              aria-label="Reserveringsformulier"
              onSubmit={handleSubmit}
              onChange={() => {
                setPreparedUrl(null);
                setSubmitError("");
              }}
            >
              <div className="reserveren-form-field">
                <label htmlFor="reserveren-naam">Naam</label>
                <input
                  type="text"
                  id="reserveren-naam"
                  name="naam"
                  placeholder="Uw naam"
                  required
                />
              </div>
              <div className="reserveren-form-field">
                <label htmlFor="reserveren-telefoon">Telefoon</label>
                <input
                  type="tel"
                  id="reserveren-telefoon"
                  name="telefoon"
                  placeholder="Uw telefoonnummer"
                  required
                />
              </div>
              <div className="reserveren-form-field">
                <label htmlFor="reserveren-email">E-mail</label>
                <input
                  type="email"
                  id="reserveren-email"
                  name="email"
                  placeholder="Uw e-mailadres"
                  required
                />
              </div>
              <div className="reserveren-form-field">
                <label htmlFor="reserveren-aankomst">Aankomst</label>
                <input
                  type="date"
                  id="reserveren-aankomst"
                  name="aankomst"
                  required
                  min={new Date().toISOString().split("T")[0]}
                  value={aankomst}
                  onChange={(e) => setAankomst(e.target.value)}
                />
              </div>
              <div className="reserveren-form-field">
                <label htmlFor="reserveren-vertrek">Vertrek</label>
                <input
                  type="date"
                  id="reserveren-vertrek"
                  name="vertrek"
                  required
                  min={aankomst || new Date().toISOString().split("T")[0]}
                  value={vertrek}
                  onChange={(e) => setVertrek(e.target.value)}
                />
              </div>
              {aankomst &&
                vertrek &&
                (availabilityStatus === "booked" ? (
                  <p className="reserveren-conflict" role="alert">
                    ⚠️ Helaas, de gekozen periode overlapt met een bestaande
                    reservering.
                  </p>
                ) : availabilityStatus === "available" ? (
                  <p className="reserveren-available" role="status">
                    ✓ De gekozen periode is beschikbaar!
                  </p>
                ) : availabilityStatus === "invalid" ? (
                  <p className="reserveren-conflict" role="alert">
                    De vertrekdatum moet na de aankomstdatum liggen.
                  </p>
                ) : (
                  <p className="reserveren-unknown" role="status">
                    Voor deze periode is nog geen beschikbaarheid gepubliceerd.
                    Neem contact met ons op voor een controle.
                  </p>
                ))}
              <label className="reserveren-cleaning-option">
                <input
                  type="checkbox"
                  name="eindschoonmaak"
                  checked={finalCleaning}
                  onChange={(event) => setFinalCleaning(event.target.checked)}
                />
                <span>Optionele eindschoonmaak (+{formatPrice(FINAL_CLEANING_FEE)})</span>
              </label>
              {(stayPrice ||
                (aankomst && vertrek && availabilityStatus !== "invalid")) && (
                <div
                  className="reserveren-price-summary"
                  aria-live="polite"
                  aria-atomic="true"
                >
                  {stayPrice && (
                    <>
                      <p className="reserveren-price-total">
                        Totale huurprijs: {formatPrice(stayPrice.total)}
                      </p>
                      <p>
                        {stayPrice.nights}{" "}
                        {stayPrice.nights === 1 ? "nacht" : "nachten"}
                      </p>
                      <p>
                        {finalCleaning && <>Inclusief eindschoonmaak ({formatPrice(FINAL_CLEANING_FEE)}). </>}
                        Exclusief €300 terugbetaalbare borg.
                      </p>
                    </>
                  )}
                  {aankomst &&
                    vertrek &&
                    !stayPrice &&
                    availabilityStatus !== "invalid" && (
                      <p>
                        Voor dit jaar is nog geen huurprijs beschikbaar. Neem
                        contact met ons op.
                      </p>
                    )}
                </div>
              )}
              <div className="reserveren-form-field">
                <label htmlFor="reserveren-volwassenen">Volwassenen</label>
                <select
                  id="reserveren-volwassenen"
                  name="volwassenen"
                  required
                  value={volwassenen}
                  onChange={(e) => setVolwassenen(e.target.value)}
                >
                  <option value="1">1</option>
                  <option value="2">2</option>
                </select>
              </div>
              <div className="reserveren-form-field">
                <label htmlFor="reserveren-kinderen">Kinderen</label>
                <select
                  id="reserveren-kinderen"
                  name="kinderen"
                  required
                  value={kinderen}
                  onChange={(e) => setKinderen(e.target.value)}
                >
                  <option value="0">0</option>
                  <option value="1">1</option>
                  <option value="2">2</option>
                </select>
              </div>
              <div className="reserveren-form-field">
                <label htmlFor="reserveren-baby">Baby</label>
                <select
                  id="reserveren-baby"
                  name="baby"
                  required
                  value={baby}
                  onChange={(e) => setBaby(e.target.value)}
                >
                  <option value="0">0</option>
                  <option value="1">1</option>
                </select>
              </div>
              <div className="reserveren-form-field">
                <label htmlFor="reserveren-opmerkingen">Opmerkingen</label>
                <textarea
                  id="reserveren-opmerkingen"
                  name="opmerkingen"
                  placeholder="Eventuele opmerkingen of vragen"
                  rows={4}
                />
              </div>
              <button type="submit" className="reserveren-btn-primary">
                Aanvragen via WhatsApp
              </button>
            </form>
            {submitError && <p role="alert">{submitError}</p>}
            {preparedUrl && <WhatsAppHandoff url={preparedUrl} />}
          </div>

          <div className="reserveren-details">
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
            <ul className="reserveren-details-links">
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
                E-mail: <a href={`mailto:${SITE_EMAIL}`}>{SITE_EMAIL}</a>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section
        className="reserveren-cta"
        style={{
          backgroundImage: publicAssetUrl("images/slider/slider-5.jpeg"),
        }}
      >
        <div className="reserveren-cta-overlay" />
        <div className="reserveren-cta-inner">
          <h2>Liever eerst even kijken?</h2>
          <Link to="/het-huisje/" className="reserveren-btn-primary">
            Bekijk het huisje
          </Link>
        </div>
      </section>
    </>
  );
}
