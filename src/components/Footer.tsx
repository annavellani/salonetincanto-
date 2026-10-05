import { Camera, MapPin, Phone } from "lucide-react";
import { Link } from "react-router-dom";
import { navigation, siteConfig } from "../data/siteConfig";
import { Brand } from "./Header";
import { Watercolor } from "./Watercolor";

export function Footer() {
  return <footer className="site-footer">
    <Watercolor className="watercolor--footer" />
    <div className="container footer-grid">
      <div className="footer-brand"><Brand footer /></div>
      <div><h3>Pagine</h3><ul>{navigation.map((item) => <li key={item.to}><Link to={item.to}>{item.label}</Link></li>)}</ul></div>
      <div><h3>Contatti</h3><ul className="footer-contact"><li><Phone size={14} /><a href={siteConfig.phoneHref}>{siteConfig.phone}</a></li><li><MapPin size={14} /><a href={siteConfig.maps}>{siteConfig.address.replace(" (Carasso), Svizzera", "")}</a></li><li><Camera size={14} /><a href={siteConfig.instagram} target="_blank" rel="noreferrer">{siteConfig.instagramHandle}</a></li></ul></div>
      <div className="footer-follow"><h3>Seguici</h3><a className="social-link" href={siteConfig.instagram} target="_blank" rel="noreferrer" aria-label="Seguici su Instagram"><Camera /></a></div>
    </div>
    <div className="container footer-bottom">© Salone T’Incanto. Tutti i diritti riservati.</div>
  </footer>;
}
