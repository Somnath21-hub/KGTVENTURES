import { lazy, Suspense, useRef, useState } from 'react';
import { Link } from 'react-router';
import { ArrowUpRight, Gift, MapPin } from 'lucide-react';
import { brands } from '../data/brands';
import { siteConfig } from '../data/siteConfig';
import ApproachSection from '../components/ApproachSection';
import BrandGrid from '../components/BrandGrid';
import Button from '../components/Button';
import Container from '../components/Container';
import GallerySection from '../components/GallerySection';
import Hero from '../components/Hero';
import NotifyForm from '../components/NotifyForm';
import SectionHeading from '../components/SectionHeading';
import useEditorialMotion from '../motion/useEditorialMotion';

const HolidayOfferPopup = lazy(() => import('../components/HolidayOfferPopup'));

export default function Home() {
  const [offerOpen, setOfferOpen] = useState(false);
  const home = useRef(null);
  const { founder, metrics } = siteConfig;
  useEditorialMotion(home);

  return (
    <div className="editorial-home" ref={home}>
      <Hero />
      <section className="house-band section--paper" aria-label="KGT Ventures at a glance">
        <Container className="house-layout">
          <div className="house-statement">
            <p className="eyebrow eyebrow--rule">The KGT philosophy</p>
            <p className="house-phrase" data-word-reveal>
              {'Indian at heart.'.split(' ').map((word) => <span data-word key={word}>{word} </span>)}
            </p>
            <p>We start with familiar materials, flavours and traditions, then build brands that can carry them forward.</p>
          </div>
          <dl className="house-metrics">
            {metrics.map(({ value, label }) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>
                  {/^\d+$/u.test(value) ? <><span className="sr-only">{value}</span><span aria-hidden="true" data-counter={value}>{value}</span></> : value}
                </dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      <section id="brands" className="section section--paper portfolio-section" tabIndex={-1}>
        <Container>
          <div className="section-top portfolio-heading" data-reveal>
            <SectionHeading eyebrow="The portfolio" title={<>Our <em>ventures.</em></>} />
            <div className="portfolio-intro">
              <p className="section-description">Each venture starts with something worth carrying forward, from Indian weaving traditions to the flavours of Jharkhand.</p>
              <Link className="text-link" to="/brands">View all ventures <ArrowUpRight size={17} aria-hidden="true" /></Link>
            </div>
          </div>
          <BrandGrid brands={brands} editorial />
        </Container>
      </section>

      <GallerySection />

      <ApproachSection />

      <section id="founder" className="section founder-feature" tabIndex={-1}>
        <Container className="founder-feature-layout">
          <div className="founder-feature-intro" data-reveal>
            <SectionHeading eyebrow="From the founder" title={founder.name} />
          </div>

          <figure className="founder-feature-portrait">
            <div className="founder-feature-image" data-image-reveal>
              <img src={founder.image} srcSet={`${founder.imageSmall} 420w, ${founder.image} 760w`}
                sizes="(max-width: 759px) calc(100vw - 40px), 37vw"
                width={760} height={950} alt="Kunal Gupta seated at his desk in Ranchi" loading="lazy" decoding="async" />
            </div>
            <figcaption>
              <span>{founder.role}</span>
              <span><MapPin size={15} aria-hidden="true" /> {founder.location}</span>
            </figcaption>
          </figure>

          <div className="founder-feature-story" data-reveal>
            <blockquote>“{founder.quote}”</blockquote>
            <p className="section-description">{founder.shortBio}</p>
            <Button variant="secondary" to="/founder">Meet the founder <ArrowUpRight size={17} aria-hidden="true" /></Button>
          </div>
        </Container>
      </section>

      <section id="notify" className="section section--paper notify-section" tabIndex={-1}>
        <Container className="newsletter-layout">
          <div data-reveal>
            <SectionHeading eyebrow="Uphaarly" title="Get launch updates" description="Send us a request to hear when Uphaarly opens." />
            <button type="button" className="text-link offer-link" onClick={() => setOfferOpen(true)}>
              <Gift size={17} aria-hidden="true" /> View Christmas offer
            </button>
          </div>
          <NotifyForm brandName="Uphaarly" />
        </Container>
      </section>

      <section className="section collaboration-section">
        <Container className="collaboration" data-reveal>
          <SectionHeading eyebrow="Collaborate" title={<>Let’s build something <em>together.</em></>} description="We welcome inquiries about distribution, retail and strategic partnerships." />
          <span className="magnetic-target" data-magnetic>
            <Button to="/contact">Start a conversation <ArrowUpRight size={17} aria-hidden="true" /></Button>
          </span>
        </Container>
      </section>

      {offerOpen && (
        <Suspense fallback={<p className="sr-only" role="status">Loading Christmas offer…</p>}>
          <HolidayOfferPopup onClose={() => setOfferOpen(false)} />
        </Suspense>
      )}
    </div>
  );
}
