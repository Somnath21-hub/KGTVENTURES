import { useId, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { avifSources, handloomMedia } from '../data/editorialMedia';
import Container from './Container';
import SectionHeading from './SectionHeading';

const handloomSizes = '(max-width: 759px) calc(100vw - 40px), 43vw';

const principles = [
  {
    title: 'Craft & quality',
    headline: 'Start with honest materials.',
    description: 'We refine products in small batches, from sourcing and quality checks to the packaging they arrive in.',
    details: ['Authentic materials', 'Small-batch refinement', 'Thoughtful packaging'],
  },
  {
    title: 'Indian heritage',
    headline: 'Bring regional craft into everyday life.',
    description: 'Our brands reflect the traditions they come from, including India’s regional recipes, textile techniques and makers.',
    details: ['Regional craft', 'Textile heritage', 'Traditional recipes'],
  },
  {
    title: 'Modern commerce',
    headline: 'Get good products into more hands.',
    description: 'We pair our online stores with select retailers and corporate gifting to reach people wherever they shop.',
    details: ['Digital storefronts', 'Curated retail', 'Corporate gifting'],
  },
];

export default function ApproachSection() {
  const id = useId();
  const [open, setOpen] = useState(0);

  return (
    <section id="approach" className="section section--paper approach-section" tabIndex={-1}>
      <Container>
        <div className="section-top approach-heading" data-reveal>
          <SectionHeading eyebrow="Why KGT Ventures" title={<>How we <em>build.</em></>} />
          <p className="section-description">From choosing the materials to getting products into people’s hands, three principles guide every brand we build.</p>
        </div>

        <div className="approach-layout">
          <figure className="approach-photo" data-image-reveal>
            <picture>
              <source type="image/avif" srcSet={avifSources(handloomMedia.srcSet)} sizes={handloomSizes} />
              <img src={handloomMedia.source} srcSet={handloomMedia.srcSet} sizes={handloomSizes}
                width={840} height={560} alt={handloomMedia.alt} loading="lazy" decoding="async" />
            </picture>
          </figure>

          <div className="approach-principles">
            {principles.map((principle, index) => {
              const expanded = index === open;
              const buttonId = `${id}-principle-${index}`;
              const panelId = `${id}-panel-${index}`;
              return (
                <div className="approach-principle" data-open={expanded} key={principle.title}>
                  <h3>
                    <button type="button" id={buttonId} aria-expanded={expanded} aria-controls={panelId}
                      onClick={() => setOpen((current) => current === index ? null : index)}>
                      {principle.title}
                      <span className="approach-toggle" aria-hidden="true"><ChevronDown size={19} /></span>
                    </button>
                  </h3>
                  <div className="approach-panel" id={panelId} role="region" aria-labelledby={buttonId} hidden={!expanded}>
                    <h4 className="approach-panel-lead">{principle.headline}</h4>
                    <p>{principle.description}</p>
                    <ul>
                      {principle.details.map((detail) => <li key={detail}>{detail}</li>)}
                    </ul>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}
