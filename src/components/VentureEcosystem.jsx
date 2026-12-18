import { useRef, useState } from 'react';
import { Link } from 'react-router';
import { ArrowUpRight, CookingPot, Layers3, Plus, Shirt, Sparkles } from 'lucide-react';
import { brands } from '../data/brands';
import { siteConfig } from '../data/siteConfig';
import Container from './Container';
import SectionHeading from './SectionHeading';

const ventureIcons = { 'kavvi-sarees': Shirt, 'nivala-food': CookingPot, uphaarly: Sparkles, future: Plus };
const branches = [...brands, {
  id: 'future',
  name: 'Future ventures',
  portfolioDescription: 'We welcome inquiries from makers, retailers, and distributors interested in building with KGT Ventures.',
  href: '/contact?topic=partnership',
}];

export default function VentureEcosystem() {
  const [selected, setSelected] = useState(0);
  const tabs = useRef(null);

  function handleTabKey(event, index) {
    const last = branches.length - 1;
    const nextByKey = { ArrowLeft: index === 0 ? last : index - 1, ArrowRight: index === last ? 0 : index + 1, Home: 0, End: last };
    if (!Object.hasOwn(nextByKey, event.key)) return;
    event.preventDefault();
    const next = nextByKey[event.key];
    setSelected(next);
    tabs.current.children[next].focus();
  }

  return (
    <section id="ecosystem" className="section venture-ecosystem" tabIndex={-1}>
      <Container>
        <div className="section-top corporate-section-top" data-reveal>
          <SectionHeading eyebrow="Group structure" title={<>Our venture <em>ecosystem.</em></>} />
          <p className="section-description">Each venture has its own identity, with shared support for brand development, operations and commerce. Select a venture to see where it fits.</p>
        </div>
        <div className="ecosystem-diagram" data-ecosystem>
          <div className="ecosystem-map">
            <Link to="/about" className="ecosystem-parent">
              <img src="/kgt-wordmark.webp" width={186} height={98} alt={siteConfig.name} loading="lazy" />
              <span>Parent group <ArrowUpRight size={15} aria-hidden="true" /></span>
            </Link>
            <div className="ecosystem-branches" role="tablist" aria-label="Ventures in the group" ref={tabs}>
              {branches.map((venture, index) => {
                const Icon = ventureIcons[venture.id] ?? Layers3;
                return (
                  <button className="ecosystem-node" type="button" role="tab" key={venture.id} data-venture={venture.id}
                    id={`venture-tab-${venture.id}`} aria-controls={`venture-preview-${venture.id}`}
                    aria-selected={selected === index} tabIndex={selected === index ? 0 : -1}
                    onClick={() => setSelected(index)} onKeyDown={(event) => handleTabKey(event, index)}>
                    <Icon size={19} strokeWidth={1.65} aria-hidden="true" />
                    <span>{venture.name}</span>
                  </button>
                );
              })}
            </div>
          </div>
          {branches.map((venture, index) => (
            <div className="ecosystem-preview" role="tabpanel" key={venture.id} data-venture={venture.id}
              id={`venture-preview-${venture.id}`} aria-labelledby={`venture-tab-${venture.id}`} hidden={selected !== index}>
              <div>
                {venture.status && <p className="eyebrow">{venture.status === 'coming-soon' ? 'In development' : venture.category}</p>}
                <h3>{venture.name}</h3>
              </div>
              <div className="ecosystem-preview-story">
                <p>{venture.portfolioDescription ?? venture.description}</p>
                <Link className="text-link" to={venture.href}>
                  {venture.status ? `Explore ${venture.name}` : 'Discuss a partnership'} <ArrowUpRight size={17} aria-hidden="true" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
