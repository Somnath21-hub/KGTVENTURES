import { ArrowDown, ArrowUpRight, Layers3, Sparkle, Wheat } from 'lucide-react';
import { avifSources, heroMedia } from '../data/editorialMedia';
import Button from './Button';
import Container from './Container';

export default function Hero() {
  return (
    <section className="home-hero" data-hero>
      <div className="hero-scene">
        <picture className="hero-image" data-hero-image>
          <source type="image/avif" media="(max-width: 759px)" srcSet={avifSources(heroMedia.portrait)} sizes="100vw" width={640} height={800} />
          <source media="(max-width: 759px)" srcSet={heroMedia.portrait} sizes="100vw" width={640} height={800} />
          <source type="image/avif" srcSet={avifSources(heroMedia.landscape)} sizes="100vw" />
          <img
            src={heroMedia.source}
            srcSet={heroMedia.landscape}
            sizes="100vw"
            width={1536}
            height={1024}
            alt="A length of copper silk with a woven gold border suspended in a sandstone pavilion"
            fetchpriority="high"
          />
        </picture>
        <div className="hero-grade" />
        <div className="hero-light" data-hero-light aria-hidden="true" />
        <div className="hero-ornaments" aria-hidden="true">
          <svg viewBox="0 0 510 530" className="hero-thread" fill="none" focusable="false">
            <path data-hero-thread pathLength="1" d="M475 33C395 26 317 54 287 112C247 191 365 198 353 273C340 357 203 353 143 399C101 431 99 470 138 508" />
            <path className="hero-thread-echo" d="M491 51C392 53 348 66 319 123C289 183 392 199 378 277C362 374 229 366 167 414C139 435 130 473 158 503" />
          </svg>
          <span className="hero-token hero-token--weave" data-hero-token><Layers3 size={19} /></span>
          <span className="hero-token hero-token--harvest" data-hero-token><Wheat size={17} /></span>
          <span className="hero-token hero-token--spark" data-hero-token><Sparkle size={16} /></span>
        </div>
      </div>

      <Container className="hero-layout">
        <div className="hero-copy">
          <p className="hero-kicker eyebrow eyebrow--rule">An independent Indian brand house</p>
          <h1 className="hero-title" aria-label="Made of India.">
            <span className="hero-title-line" aria-hidden="true">Made of</span>
            <em className="hero-title-line hero-title-line--accent" aria-hidden="true">
              {Array.from('India.', (letter, index) => <span data-hero-letter key={index}>{letter}</span>)}
            </em>
          </h1>
          <p className="hero-description">We build loved Indian brands around the textiles, flavours and craft we grew up with.</p>
          <div className="hero-actions button-row">
            <span className="magnetic-target" data-magnetic>
              <Button href="#brands">Explore our ventures <ArrowUpRight size={18} aria-hidden="true" /></Button>
            </span>
            <a className="text-link hero-story-link" href="#approach">How we build <ArrowDown size={16} aria-hidden="true" /></a>
          </div>
        </div>
        <div className="hero-footer">
          <a className="hero-scroll" href="#brands" aria-label="Scroll to the ventures">
            <span className="hero-scroll-icon"><ArrowDown size={16} aria-hidden="true" /></span>
            <span>Scroll to explore</span>
          </a>
          <span className="hero-location"><Sparkle size={12} aria-hidden="true" /> Based in Ranchi, India</span>
        </div>
      </Container>
    </section>
  );
}
