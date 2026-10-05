import { Camera, MapPin, Phone } from "lucide-react";
import { Button, ImagePlaceholder, SectionHeading } from "../components/Primitives";
import { Seo } from "../components/Seo";
import { Reveal } from "../components/Reveal";
import { Watercolor } from "../components/Watercolor";
import { siteConfig } from "../data/siteConfig";

export function Contacts() {
  return <main className="page-main contacts-page container section-pad">
    <Seo title="Contatti" description="Contatta Salone T’Incanto e raggiungici in Via Birreria 10 a Bellinzona." />
    <SectionHeading eyebrow="Ti aspettiamo" title="Contattaci" level="h1">Siamo qui per te.</SectionHeading>
    <Reveal><div className="contact-layout section-with-wash"><Watercolor className="watercolor--contacts" /><div className="contact-details">
      <a className="contact-item" href={siteConfig.phoneHref}><span><Phone /></span><div><small>Chiamaci</small><strong>{siteConfig.phone}</strong></div></a>
      <a className="contact-item" href={siteConfig.instagram} target="_blank" rel="noreferrer"><span><Camera /></span><div><small>Seguici su Instagram</small><strong>{siteConfig.instagramHandle}</strong></div></a>
      <div className="contact-item"><span><MapPin /></span><div><small>Vieni a trovarci</small><strong>{siteConfig.address}</strong><Button href={siteConfig.maps} target="_blank" rel="noreferrer" variant="outline">Apri su Google Maps</Button></div></div>
    </div><ImagePlaceholder src={siteConfig.images.contactSalon} label="Fotografia del salone da aggiungere" className="contact-photo" /></div></Reveal>
  </main>;
}
