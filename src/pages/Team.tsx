import { Button, ImagePlaceholder, SectionHeading } from "../components/Primitives";
import { Seo } from "../components/Seo";
import { Reveal } from "../components/Reveal";
import { Watercolor } from "../components/Watercolor";
import { team } from "../data/team";
import { siteConfig } from "../data/siteConfig";

export function Team() {
  const images = [siteConfig.images.marina, siteConfig.images.ava];
  return <main className="page-main team-page container section-pad">
    <Seo title="Team" description="Conosci Marina e Ava, il team di Salone T’Incanto a Bellinzona." />
    <SectionHeading eyebrow="Le persone dietro T’Incanto" title="Il nostro team" level="h1">Passione, competenza e creatività per prenderci cura della tua bellezza, ogni giorno.</SectionHeading>
    <div className="team-list">{team.map((member, index) => <Reveal key={member.name}><article className={`team-member ${index % 2 ? "team-member--reverse" : ""}`}>
      <Watercolor className={`watercolor--team watercolor--team-${index + 1}`} />
      <ImagePlaceholder src={images[index]} label={`Fotografia di ${member.name} da aggiungere`} className="team-member__photo" />
      <div className="team-member__copy"><p className="eyebrow">{member.role}</p><h2>{member.name}</h2>{member.description.split("\n\n").map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div>
    </article></Reveal>)}</div>
    <div className="centered-action"><Button href={siteConfig.phoneHref}>Prenota ora</Button></div>
  </main>;
}
