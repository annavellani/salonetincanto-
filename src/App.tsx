import { useEffect } from "react";
import { BrowserRouter, Navigate, Route, Routes, useLocation } from "react-router-dom";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { Contacts } from "./pages/Contacts";
import { Home } from "./pages/Home";
import { Reviews } from "./pages/Reviews";
import { Services } from "./pages/Services";
import { Team } from "./pages/Team";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    const behavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
    window.scrollTo({ top: 0, behavior });
  }, [pathname]);
  return null;
}

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/servizi" element={<Services />} />
        <Route path="/team" element={<Team />} />
        <Route path="/recensioni" element={<Reviews />} />
        <Route path="/contatti" element={<Contacts />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}

export default App;
