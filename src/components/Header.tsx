import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, Phone, X } from "lucide-react";
import { navigation, siteConfig } from "../data/siteConfig";

export function Brand({ footer = false }: { footer?: boolean }) {
  return <Link to="/" className={`brand ${footer ? "brand--footer" : ""}`} aria-label="Salone T’Incanto, home">
    <img src={siteConfig.logoPath} alt="Logo Salone T’Incanto" width={footer ? 62 : 58} height={footer ? 62 : 58} />
    {footer && <span className="brand__footer-copy"><strong>SALONE T’INCANTO</strong><small>Esprimi un desiderio</small></span>}
  </Link>;
}

export function Header() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  return <header className="site-header">
    <div className="header-inner container">
      <Brand />
      <a className="button button--primary header-book header-book--mobile" href={siteConfig.phoneHref}><Phone size={14} fill="currentColor" /> Prenota ora</a>
      <button className="menu-toggle" aria-label={open ? "Chiudi menu" : "Apri menu"} aria-expanded={open} aria-controls="main-navigation" onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
      <nav id="main-navigation" className={`main-navigation ${open ? "is-open" : ""}`} aria-label="Navigazione principale">
        {navigation.map((item) => <NavLink key={item.to} to={item.to} end={item.to === "/"} onClick={close}>{item.label}</NavLink>)}
        <a className="button button--primary header-book" href={siteConfig.phoneHref}><Phone size={15} fill="currentColor" /> Prenota ora</a>
      </nav>
    </div>
  </header>;
}
