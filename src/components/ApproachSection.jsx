import { useId, useState } from 'react';
import { BadgeCheck, ChevronDown, Landmark, Store } from 'lucide-react';
import { avifSources, handloomMedia } from '../data/editorialMedia';
import Container from './Container';
import SectionHeading from './SectionHeading';

const mediaSizes = '(max-width: 759px) calc(100vw - 40px), (max-width: 1500px) 43vw, 560px';

const principles = [
  {
    title: 'Craft & quality',
    icon: BadgeCheck,
    headline: 'Start with honest materials.',
    description: 'Careful sourcing, small-batch refinement and thoughtful packaging.',
    media: { ...handloomMedia, width: 840, height: 560 },
  },
  {
    title: 'Indian heritage',
    icon: Landmark,
    headline: 'Bring regional craft into everyday life.',
    description: 'Honouring regional recipes, textile traditions and the makers behind them.',
    media: {
      source: '/images/nivala-thekua-520.webp',
      srcSet: '/images/nivala-thekua-360.webp 360w, /images/nivala-thekua-520.webp 520w, /images/nivala-thekua-760.webp 760w',
      width: 760,
      height: 950,
      alt: 'Illustrative serving of traditional hand-patterned Thekua on a brass plate',
    },
  },
  {
    title: 'Modern commerce',
    icon: Store,
    headline: 'Get good products into more hands.',
    description: 'Connecting customers through online stores, curated retail and corporate gifting.',
    media: {
      source: '/images/kgt-studio-840.webp',
      srcSet: '/images/kgt-studio-480.webp 480w, /images/kgt-studio-840.webp 840w',
      width: 840,
      height: 1050,
      alt: 'Product packaging studies, textile swatches and traditional biscuits on a studio worktable',
    },
  },
];

export default function ApproachSection() {
  const id = useId();
  const [selection, setSelection] = useState({ index: 0, expanded: true });
  const { media } = principles[selection.index];

  return (
    <section id="approach" className="section section--paper approach-section" tabIndex={-1}>
      <Container>
        <div className="section-top approach-heading" data-reveal>
          <SectionHeading eyebrow="Why KGT Ventures" title={<>How we <em>build.</em></>} />
          <p className="section-description">From choosing the materials to getting products into people’s hands, three principles guide every brand we build.</p>
        </div>

        <div className="approach-layout">
          <div className="approach-principles" data-reveal>
            {principles.map((principle, index) => {
              const expanded = index === selection.index && selection.expanded;
              const Icon = principle.icon;
              const buttonId = `${id}-principle-${index}`;
              const panelId = `${id}-panel-${index}`;
              return (
                <div className="approach-principle" data-open={expanded} key={principle.title}>
                  <h3>
                    <button type="button" id={buttonId} aria-expanded={expanded} aria-controls={panelId}
                      onClick={() => setSelection((current) => ({ index, expanded: current.index !== index || !current.expanded }))}>
                      <span className="approach-principle-icon"><Icon size={21} strokeWidth={1.6} aria-hidden="true" /></span>
                      <span>{principle.title}</span>
                      <span className="approach-toggle" aria-hidden="true"><ChevronDown size={19} /></span>
                    </button>
                  </h3>
                  <div className="approach-panel" id={panelId} role="region" aria-labelledby={buttonId} hidden={!expanded}>
                    <h4 className="approach-panel-lead">{principle.headline}</h4>
                    <p>{principle.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
          <figure className="approach-photo" data-image-reveal>
            <picture key={selection.index}>
              <source type="image/avif" srcSet={avifSources(media.srcSet)} sizes={mediaSizes} />
              <img src={media.source} srcSet={media.srcSet} sizes={mediaSizes}
                width={media.width} height={media.height} alt={media.alt} loading="lazy" decoding="async" />
            </picture>
          </figure>
        </div>
      </Container>
    </section>
  );
}
