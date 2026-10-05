import { Camera, Star } from "lucide-react";
import { BeforeAfterSlider } from "../components/BeforeAfterSlider";
import { Button, SectionHeading } from "../components/Primitives";
import { Seo } from "../components/Seo";
import { Reveal } from "../components/Reveal";
import { Watercolor } from "../components/Watercolor";
import { reviews, transformations } from "../data/reviews";
import { siteConfig } from "../data/siteConfig";

export function Reviews() {
  return <main className="page-main reviews-page section-pad">
    <Seo title="Recensioni e lavori" description="Leggi le recensioni e scopri le trasformazioni realizzate da Salone T’Incanto." />
    <Reveal><section className="container work-section section-with-wash"><Watercolor className="watercolor--work" /><SectionHeading eyebrow="La creatività prende forma" title="I nostri lavori" level="h1">Ogni capello racconta una storia. Scopri alcune delle nostre trasformazioni.</SectionHeading>
      <div className="transformation-grid">{transformations.map((item) => <BeforeAfterSlider key={item.id} before={siteConfig.images.transformations[item.id - 1].before} after={siteConfig.images.transformations[item.id - 1].after} title={`Trasformazione ${item.id}`} />)}</div>
      <div className="centered-action"><Button href={siteConfig.instagram} target="_blank" rel="noreferrer"><Camera size={16} /> Scopri altri nostri lavori</Button></div>
    </section></Reveal>
    <Reveal><section className="container reviews-section section-with-wash"><Watercolor className="watercolor--reviews" /><SectionHeading eyebrow="La vostra esperienza" title="Le vostre parole">La soddisfazione di chi si affida a noi è la nostra più grande conquista.</SectionHeading>
      <div className="review-grid">{reviews.map((review) => <article className="review-card" key={review.id}><div className="review-stars" aria-label="Cinque stelle">{Array.from({ length: 5 }, (_, index) => <Star key={index} size={16} fill="currentColor" strokeWidth={1} />)}</div><p>{review.text}</p><div className="review-author"><span className="review-avatar" aria-hidden="true">—</span><span>{review.name}</span></div></article>)}</div>
      <div className="centered-action"><Button href={siteConfig.googleReviews} target="_blank" rel="noreferrer" variant="outline">Leggi altre recensioni su Google</Button></div>
    </section></Reveal>
  </main>;
}
