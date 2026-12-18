import { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router';
import { ArrowLeft, ArrowRight, ArrowUpRight, Pause, Play } from 'lucide-react';
import { brands } from '../data/brands';
import Container from './Container';
import SectionHeading from './SectionHeading';
import VenturePicture from './VenturePicture';

const sizes = '(max-width: 759px) calc(100vw - 40px), (max-width: 1536px) 55vw, 800px';
const autoScrollInterval = 4500;
const reducedMotion = '(prefers-reduced-motion: reduce)';
const count = brands.length;
const last = count - 1;
const loopedBrands = [...brands, brands[0]];

export default function VenturePortfolio() {
  const [active, setActive] = useState(0);
  const [enhanced, setEnhanced] = useState(false);
  const [playing, setPlaying] = useState(false);
  const track = useRef(null);
  const activeIndex = useRef(0);
  const playToggle = useRef(null);
  const canLoop = enhanced && count > 1;
  const slides = canLoop ? loopedBrands : brands;

  const alignSlide = useCallback((index, behavior = 'auto') => {
    const strip = track.current;
    const slide = strip?.children[index];
    if (slide) strip.scrollTo({ left: slide.offsetLeft, behavior });
  }, []);

  useEffect(() => {
    const preference = window.matchMedia(reducedMotion);
    setEnhanced(true);
    setPlaying(!preference.matches && count > 1);
    function pauseOnPreferenceChange(event) {
      if (event.matches) setPlaying(false);
    }
    preference.addEventListener('change', pauseOnPreferenceChange);
    return () => preference.removeEventListener('change', pauseOnPreferenceChange);
  }, []);

  useEffect(() => {
    if (!playing || !canLoop) return;

    const strip = track.current;
    const hover = window.matchMedia('(hover: hover)');
    let timer;

    function advance() {
      const focused = document.activeElement;
      if (document.hidden || document.querySelector('dialog[open]')) return;
      if (strip.parentElement.contains(focused) && focused !== playToggle.current) return;
      if (hover.matches && strip.matches(':hover')) return;
      alignSlide(activeIndex.current + 1);
    }

    function stopTimer() {
      window.clearInterval(timer);
      timer = undefined;
    }

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.intersectionRatio >= 0.25) timer ??= window.setInterval(advance, autoScrollInterval);
      else stopTimer();
    }, { threshold: 0.25 });
    observer.observe(strip);

    return () => {
      observer.disconnect();
      stopTimer();
    };
  }, [alignSlide, canLoop, playing]);

  function selectSlide(index) {
    if (index < 0 || index > last) return;
    setPlaying(false);
    alignSlide(index);
  }

  function updatePosition(event) {
    const strip = event.currentTarget;
    const stride = strip.children[1]?.offsetLeft;
    if (!stride) return;

    const index = Math.max(0, Math.min(slides.length - 1, Math.round(strip.scrollLeft / stride)));
    if (canLoop && index === count && Math.abs(strip.scrollLeft - strip.children[count].offsetLeft) <= 2) {
      // The final copy looks identical to the first card, so reset without a backwards scroll.
      alignSlide(0, 'instant');
    }
    const next = index % count;
    if (next !== activeIndex.current) {
      activeIndex.current = next;
      setActive(next);
    }
  }

  function handleTrackKey(event) {
    if (event.target !== event.currentTarget) return;
    const nextByKey = { ArrowLeft: active - 1, ArrowRight: active + 1, Home: 0, End: last };
    if (!Object.hasOwn(nextByKey, event.key)) return;
    event.preventDefault();
    selectSlide(nextByKey[event.key]);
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
            <p className="portfolio-position" aria-live={playing ? 'off' : 'polite'} aria-atomic="true">
              <span className="sr-only">{brands[active].name}, venture </span>{active + 1} <span aria-hidden="true">/</span><span className="sr-only"> of </span> {brands.length}
            </p>
            <div className="portfolio-progress" aria-hidden="true">
              {brands.map((brand, index) => <span key={brand.id} data-current={index === active} />)}
            </div>
            <div className="portfolio-arrows">
              <button className="icon-button" type="button" aria-label="Previous venture" aria-controls="portfolio-track"
                aria-disabled={active === 0} onClick={() => selectSlide(active - 1)}><ArrowLeft size={20} aria-hidden="true" /></button>
              <button className="icon-button" type="button" aria-label="Next venture" aria-controls="portfolio-track"
                aria-disabled={active === last} onClick={() => selectSlide(active + 1)}><ArrowRight size={20} aria-hidden="true" /></button>
              <button ref={playToggle} className="portfolio-play" type="button" aria-controls="portfolio-track"
                aria-label={playing ? 'Pause venture auto-scroll' : 'Play venture auto-scroll'} onClick={() => setPlaying((current) => !current)}>
                {playing ? <Pause size={16} aria-hidden="true" /> : <Play size={16} aria-hidden="true" />}
                {playing ? 'Pause' : 'Play'}
              </button>
            </div>
          </div>

          <div className="portfolio-track" id="portfolio-track" ref={track} tabIndex={0} role="region" aria-label="Venture slides" data-lenis-prevent-horizontal=""
            onScroll={updatePosition} onKeyDown={handleTrackKey}
            onPointerDown={() => setPlaying(false)} onWheel={(event) => {
              if (event.deltaX || event.shiftKey) setPlaying(false);
            }}>
            {slides.map((brand, index) => {
              const upcoming = brand.status === 'coming-soon';
              const clone = index === count;
              return (
                <article className="portfolio-slide" key={clone ? `${brand.id}-loop` : brand.id} data-venture={brand.id} data-status={brand.status}
                  aria-hidden={clone || undefined} inert={clone ? '' : undefined} aria-roledescription="slide" aria-label={`${index % count + 1} of ${count}`}
                  onFocus={() => {
                    if (clone) return;
                    setPlaying(false);
                    if (index !== active) alignSlide(index, 'instant');
                  }}>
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
