import { Link } from "react-router-dom";
import { SITE_EMAIL, SITE_NAME, SITE_URL } from "../config/site";
import "./Footer.css";

function Footer() {
  return (
    <footer className="site-footer" aria-label="Sitefooter">
      <div className="footer-inner">
        <div className="footer-grid">
          <div>
            <h3 className="footer-heading">Contact</h3>
            <p>{SITE_NAME}</p>
            <p>Locatienr. 227</p>
            <p>Bongerdlaan 3</p>
            <p>1747 CA Tuitjenhorn</p>
            <p>Noord-Holland</p>
            <p>
              <a href="tel:0031226391481">022-6391481</a>
            </p>
            <p>
              <a href={`mailto:${SITE_EMAIL}`}>{SITE_EMAIL}</a>
            </p>
          </div>

          <div>
            <h3 className="footer-heading">Snelle links</h3>
            <ul className="footer-links">
              <li>
                <Link to="/het-huisje">Het huisje</Link>
              </li>
              <li>
                <Link to="/het-park">Het Park</Link>
              </li>
              <li>
                <Link to="/tarieven">Tarieven &amp; Voorwaarden</Link>
              </li>
              <li>
                <Link to="/reserveren">Reserveren</Link>
              </li>
              <li>
                <Link to="/contact">Contact</Link>
              </li>
            </ul>
          </div>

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
