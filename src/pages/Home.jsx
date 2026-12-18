import { lazy, Suspense, useRef, useState } from 'react';
import { Link } from 'react-router';
import { ArrowUpRight, Gift, MapPin } from 'lucide-react';
import { brands } from '../data/brands';
import { siteConfig } from '../data/siteConfig';
import ApproachSection from '../components/ApproachSection';
import CompanyPrinciples from '../components/CompanyPrinciples';
import Button from '../components/Button';
import Container from '../components/Container';
import GallerySection from '../components/GallerySection';
import Hero from '../components/Hero';
import NotifyForm from '../components/NotifyForm';
import SectionHeading from '../components/SectionHeading';
import StudioImage from '../components/StudioImage';
import VentureEcosystem from '../components/VentureEcosystem';
import VenturePortfolio from '../components/VenturePortfolio';
import useEditorialMotion from '../motion/useEditorialMotion';

const HolidayOfferPopup = lazy(() => import('../components/HolidayOfferPopup'));

export default function Home() {
  const [offerOpen, setOfferOpen] = useState(false);
  const home = useRef(null);
  const { founder } = siteConfig;
  const nextVenture = brands.find(({ status }) => status === 'coming-soon');
  useEditorialMotion(home);

  return (
    <div className="editorial-home" ref={home}>
      <Hero />
      <section id="about" className="section section--paper group-introduction" tabIndex={-1}>
        <Container className="group-introduction-layout">
          <div className="group-introduction-copy" data-reveal>
            <SectionHeading eyebrow="About KGT Ventures" title={<>One group.<br /><em>Distinct brands.</em></>} />
            <p className="section-description">Based in Ranchi, KGT Ventures develops consumer brands around the work of Indian makers and the products people return to.</p>
            <p className="group-description">Building across categories lets each venture focus on its own customers and craft while the group supports brand development, operations and distribution.</p>
            <Link className="text-link" to="/about">Discover our story <ArrowUpRight size={17} aria-hidden="true" /></Link>
          </div>
          <figure className="group-introduction-photo" data-image-reveal><StudioImage /></figure>
        </Container>
      </section>

      <VentureEcosystem />

      <VenturePortfolio />

      <GallerySection />

      <CompanyPrinciples />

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

      {nextVenture && (
        <section id="notify" className="section section--paper notify-section" tabIndex={-1}>
          <Container className="newsletter-layout">
            <div data-reveal>
              <SectionHeading eyebrow="Portfolio updates" title={`What’s next for ${nextVenture.name}`}
                description={`${nextVenture.name} is in development. Request an update when the venture launches.`} />
              <button type="button" className="text-link offer-link" onClick={() => setOfferOpen(true)}>
                <Gift size={17} aria-hidden="true" /> View Christmas offer
              </button>
            </div>
            <NotifyForm brandName={nextVenture.name} />
          </Container>
        </section>
      )}

      <section className="section collaboration-section">
        <Container className="collaboration" data-reveal>
          <SectionHeading eyebrow="Partnerships" title={<>Let’s build something <em>together.</em></>} description="We welcome inquiries from distributors, retailers, makers, and other potential partners across our ventures." />
          <span className="magnetic-target" data-magnetic>
            <Button to="/contact?topic=partnership">Get in touch <ArrowUpRight size={17} aria-hidden="true" /></Button>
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
