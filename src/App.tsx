import { BrowserRouter, Routes, Route } from "react-router-dom";
import ScrollToTop from "./components/ScrollToTop";
import Navigation from "./components/Navigation";
import Footer from "./components/Footer";
import RouteMetadata from "./components/RouteMetadata";
import Fotos from "./pages/Fotos";
import Home from "./pages/Home";
import HetHuisje from "./pages/HetHuisje";
import AankomstVertrek from "./pages/AankomstVertrek";
import Tarieven from "./pages/Tarieven";
import HetPark from "./pages/HetPark";
import Contact from "./pages/Contact";
import Reserveren from "./pages/Reserveren";
import "./App.css";
import { PUBLIC_ROUTES } from "./config/seo";

export function SiteContent() {
  return (
    <>
      <ScrollToTop />
      <RouteMetadata />
      <div className="App">
        <a href="#main-content" className="skip-link">
          Ga naar hoofdinhoud
        </a>
        <Navigation />
        <main id="main-content">
          <Routes>
            {PUBLIC_ROUTES.map((path) => <Route key={path} path={path} element={PAGE_ELEMENTS[path]} />)}
            <Route path="*" element={<h1>Pagina niet gevonden</h1>} />
          </Routes>
        </main>
        <Footer />
      </div>
    </>
  );
}

const PAGE_ELEMENTS: Record<string, React.ReactElement> = {
  "/": <Home />, "/het-huisje": <HetHuisje />, "/aankomst-vertrek": <AankomstVertrek />,
  "/tarieven": <Tarieven />, "/het-park": <HetPark />, "/fotos": <Fotos />,
  "/contact": <Contact />, "/reserveren": <Reserveren />,
};
export default function App() {
  return <BrowserRouter basename={import.meta.env.BASE_URL}><SiteContent /></BrowserRouter>;
}
