import { useRef, useState } from 'react';
import { Link } from 'react-router';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { brands } from '../data/brands';
import Container from './Container';
import SectionHeading from './SectionHeading';
import VenturePicture from './VenturePicture';

const sizes = '(max-width: 759px) calc(100vw - 40px), (max-width: 1536px) 55vw, 800px';

export default function VenturePortfolio() {
  const [active, setActive] = useState(0);
  const track = useRef(null);
  const last = brands.length - 1;

  function alignSlide(index, behavior = 'auto') {
    const slide = track.current.children[index];
    if (slide) track.current.scrollTo({ left: slide.offsetLeft, behavior });
  }

  function updatePosition(event) {
    const strip = event.currentTarget;
    const stride = strip.children[1]?.offsetLeft;
    if (stride) setActive(Math.max(0, Math.min(last, Math.round(strip.scrollLeft / stride))));
  }

  function handleTrackKey(event) {
    if (event.target !== event.currentTarget) return;
    const nextByKey = { ArrowLeft: active - 1, ArrowRight: active + 1, Home: 0, End: last };
    if (!Object.hasOwn(nextByKey, event.key)) return;
    event.preventDefault();
    alignSlide(nextByKey[event.key]);
  }

  return (
    <section id="brands" className="section section--paper portfolio-section" tabIndex={-1}>
      <Container>
        <div className="section-top portfolio-heading" data-reveal>
          <SectionHeading eyebrow="The portfolio" title={<>Our <em>ventures.</em></>} />
          <div className="portfolio-intro">
            <p className="section-description">From Indian weaving traditions to the flavours of Jharkhand, each venture brings something of its own to the group.</p>
            <Link className="text-link" to="/brands">View all ventures <ArrowUpRight size={17} aria-hidden="true" /></Link>
          </div>
        </div>

        <div className="portfolio-showcase" role="group" aria-roledescription="carousel" aria-label="Venture portfolio">
          <div className="portfolio-controls">
            <p className="portfolio-position" aria-live="polite" aria-atomic="true">
              <span className="sr-only">{brands[active].name}, venture </span>{active + 1} <span aria-hidden="true">/</span><span className="sr-only"> of </span> {brands.length}
            </p>
            <div className="portfolio-progress" aria-hidden="true">
              {brands.map((brand, index) => <span key={brand.id} data-current={index === active} />)}
            </div>
            <div className="portfolio-arrows">
              <button className="icon-button" type="button" aria-label="Previous venture" aria-controls="portfolio-track"
                aria-disabled={active === 0} onClick={() => alignSlide(active - 1)}><ArrowLeft size={20} aria-hidden="true" /></button>
              <button className="icon-button" type="button" aria-label="Next venture" aria-controls="portfolio-track"
                aria-disabled={active === last} onClick={() => alignSlide(active + 1)}><ArrowRight size={20} aria-hidden="true" /></button>
            </div>
          </div>

          <div className="portfolio-track" id="portfolio-track" ref={track} tabIndex={0} role="region" aria-label="Venture slides" data-lenis-prevent-horizontal=""
            onScroll={updatePosition} onKeyDown={handleTrackKey}>
            {brands.map((brand, index) => {
              const upcoming = brand.status === 'coming-soon';
              return (
                <article className="portfolio-slide" key={brand.id} data-venture={brand.id} data-status={brand.status}
                  aria-roledescription="slide" aria-label={`${index + 1} of ${brands.length}`}
                  onFocus={() => { if (index !== active) alignSlide(index, 'instant'); }}>
                  <div className="portfolio-photo"><VenturePicture brand={brand} sizes={sizes} /></div>
                  <div className="portfolio-copy">
                    <p className="eyebrow">{upcoming ? 'In development' : brand.category}</p>
                    <h3>{brand.name}</h3>
                    <p className="portfolio-description">{brand.portfolioDescription ?? brand.description}</p>
                    {brand.products?.length > 0 && (
                      <ul className="portfolio-offerings" aria-label="Key offerings">
                        {brand.products.slice(0, 2).map(({ id, name }) => <li key={id}>{name}</li>)}
                      </ul>
                    )}
                    <div className="portfolio-links">
                      <Link className="portfolio-action" to={brand.href} aria-label={upcoming ? `See launch details for ${brand.name}` : `Explore ${brand.name}`}>
                        {upcoming ? 'See launch details' : 'Explore the brand'} <ArrowUpRight size={18} aria-hidden="true" />
                      </Link>
                      {brand.websiteUrl && <a className="text-link" href={brand.websiteUrl} target="_blank" rel="noopener noreferrer"
                        aria-label={`Official site for ${brand.name}`}>Official site <ArrowUpRight size={15} aria-hidden="true" /></a>}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}
