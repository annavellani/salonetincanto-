import { Award, Heart, Scissors, Sparkles } from "lucide-react";
import { Button, ImagePlaceholder, SectionHeading } from "../components/Primitives";
import { Reveal } from "../components/Reveal";
import { Seo } from "../components/Seo";
import { Watercolor } from "../components/Watercolor";
import { credentials, statistics, values } from "../data/home";
import { siteConfig } from "../data/siteConfig";

export function Home() {
  return <>
    <Seo title="Home" description="Salone T’Incanto a Bellinzona: hairstyling, colore e trattamenti personalizzati." />
    <section className="hero">
      <ImagePlaceholder src={siteConfig.images.hero} label="Fotografia hero da aggiungere" className="hero__image" eager />
      <div className="hero__wash" />
      <Watercolor className="watercolor--hero" />
      <div className="hero__content container"><p className="eyebrow">Salone di bellezza · Bellinzona</p><h1>SALONE<br />T’INCANTO</h1><p className="hero__tagline">Esprimi un desiderio</p><p className="hero__description">La bellezza prende forma quando stile, personalità e cura si incontrano. Lasciati ispirare e scopri ciò che rende unico ogni tuo dettaglio.</p><Button href={siteConfig.phoneHref}>Prenota ora</Button></div>
      <a className="hero__scroll" href="#presentazione" aria-label="Scorri alla presentazione"><span /></a>
    </section>

    <Reveal><section className="intro-section section-pad container section-with-wash" id="presentazione">
      <Watercolor className="watercolor--intro" />
      <div className="intro-copy"><p className="eyebrow">Benvenuti da T’Incanto</p><h2>Un salone,<br />una storia di bellezza</h2><p>Benvenuti da Salone T’Incanto, uno spazio in cui creatività, professionalità e attenzione ai dettagli trasformano ogni appuntamento in un’esperienza speciale.</p><p>Crediamo che ogni persona abbia una bellezza unica da valorizzare. Per questo ascoltiamo i tuoi desideri, studiamo le caratteristiche dei tuoi capelli e creiamo soluzioni personalizzate, in un ambiente accogliente, positivo e ricco di ispirazione.</p><Button href="/team" variant="outline">Scopri il nostro team</Button></div>
      <ImagePlaceholder src={siteConfig.images.homeSalon} label="Fotografia del salone da aggiungere" className="intro-image" />
    </section></Reveal>

    <Reveal><section className="stats-band"><div className="stats-grid">{statistics.map(({ value, label, icon: Icon }) => <div className="stat-item" key={label}><span className="stat-icon"><Icon size={21} strokeWidth={1.5} /></span><strong>{value}</strong><span>{label}</span></div>)}</div></section></Reveal>

    <Reveal><section className="values-section section-pad container section-with-wash"><Watercolor className="watercolor--values" /><SectionHeading eyebrow="La nostra filosofia" title="I nostri valori" /><div className="value-grid">{values.map(({ title, text, icon: Icon }) => <article className="value-card" key={title}><span className="value-icon"><Icon size={22} strokeWidth={1.5} /></span><h3>{title}</h3><p>{text}</p></article>)}</div></section></Reveal>

    <Reveal><section className="credentials-section section-pad container section-with-wash"><Watercolor className="watercolor--credentials" /><SectionHeading eyebrow="Sempre in evoluzione" title="Le nostre competenze e collaborazioni" /><div className="credentials-grid">{credentials.map((item, index) => { const Icon = [Award, Scissors, Sparkles, Heart, Award][index]; return <article className="credential" key={item.title}><span><Icon size={19} strokeWidth={1.5} /></span><div><h3>{item.title}</h3><p>{item.text}</p></div></article>; })}</div></section></Reveal>
  </>;
}
