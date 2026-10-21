import { Link } from "react-router-dom";
import PhotoSlider from "../components/PhotoSlider";
import { PHOTOS } from "../data/photos";
import "./Fotos.css";

export default function Fotos() {
  return (
    <div className="fotos-page">
      <header className="fotos-intro">
        <nav aria-label="Kruimelpad"><Link to="/">Home</Link> <span aria-hidden="true">/</span> <span aria-current="page">Foto’s</span></nav>
        <h1>Foto’s</h1>
        <p>Neem een kijkje in ons huisje, de tuin en op het park.</p>
        <p>Veeg naar links of rechts over de foto om verder te kijken, of gebruik de knoppen.</p>
      </header>
      <PhotoSlider photos={PHOTOS} />
    </div>
  );
}
