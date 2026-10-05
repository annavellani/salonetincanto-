import { Button, SectionHeading } from "../components/Primitives";
import { Seo } from "../components/Seo";
import { Reveal } from "../components/Reveal";
import { Watercolor } from "../components/Watercolor";
import { ServiceSelector } from "../components/ServiceSelector";
import { specificTreatments } from "../data/services";
import { siteConfig } from "../data/siteConfig";

export function Services() {
  return <>
    <Seo title="Servizi" description="Scopri i servizi di hairstyling e i trattamenti personalizzati di Salone T’Incanto." />
    <main className="page-main services-page container section-pad">
      <Watercolor className="watercolor--services-page" />
      <SectionHeading eyebrow="Il nostro menu" title="I nostri servizi" level="h1">Ogni capello ha la sua storia. Scopri i nostri servizi personalizzati, pensati per valorizzare il tuo stile e prenderti cura della tua bellezza.</SectionHeading>
      <Reveal><ServiceSelector /></Reveal>
      <Reveal><section className="treatments-section" id="trattamenti"><div className="treatments-card"><Watercolor className="watercolor--treatments" /><SectionHeading eyebrow="La cura dei tuoi capelli" title="Trattamenti specifici" /><div className="treatment-grid">{specificTreatments.map((treatment) => <div className="treatment-chip" key={treatment}><span />{treatment}</div>)}</div></div></section></Reveal>
      <div className="centered-action"><Button href={siteConfig.phoneHref}>Prenota ora</Button></div>
    </main>
  </>;
}
