import PhoneLink from "./PhoneLink";
import OptimizedImage from "./OptimizedImage";
import { Link } from "react-router-dom";
import { SITE_EMAIL, SITE_NAME, SITE_URL } from "../config/site";
import { publicAsset } from "../utils/publicAsset";
import "./Footer.css";

function Footer() {
  return (
    <footer className="site-footer" aria-label="Sitefooter">
      <div className="footer-inner">
        <div className="footer-grid">
          <div>
            <h2 className="footer-heading">Contact</h2>
            <p>Locatienr. 227</p>
            <p>Bongerdlaan 3</p>
            <p>1747 CA Tuitjenhorn</p>
            <p>Noord-Holland</p>
            <p>
              Parkreceptie: <PhoneLink contact="park" />
            </p>
            <p>
              <a href={`mailto:${SITE_EMAIL}`}>{SITE_EMAIL}</a>
            </p>
          </div>

          <div>
            <h2 className="footer-heading">Snelle links</h2>
            <ul className="footer-links">
              <li>
                <Link to="/het-huisje/">Het huisje</Link>
              </li>
              <li>
                <Link to="/het-park/">Het Park</Link>
              </li>
              <li>
                <Link to="/tarieven/">Tarieven &amp; Voorwaarden</Link>
              </li>
              <li>
                <Link to="/reserveren/">Reserveren</Link>
              </li>
              <li>
                <Link to="/contact/">Contact</Link>
              </li>
            </ul>
          </div>

        </div>

        <div className="footer-brand-row">
          <OptimizedImage sizes="260px" className="footer-brand" src={publicAsset("images/branding/logo.png")} alt={SITE_NAME} width="880" height="440" />
        </div>

        <div className="footer-bottom">
          <span>&copy; 2026 {SITE_NAME}</span>
          <a href={SITE_URL}>www.vakantieopdebongerd.nl</a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
