import { ArrowUpRight } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import Button from '../components/Button';
import CompanyPrinciples from '../components/CompanyPrinciples';
import Container from '../components/Container';
import SectionHeading from '../components/SectionHeading';
import StudioImage from '../components/StudioImage';

export default function About() {
  return (
    <>
      <section className="section page-start about-intro">
        <Container className="about-hero-layout">
          <div>
            <SectionHeading as="h1" eyebrow="About KGT Ventures" title={<>An Indian group.<br /><em>Built around brands.</em></>}
              description="KGT Ventures brings distinct businesses together through shared operations, a commitment to quality and a long-term approach to growth." />
            <div className="button-row">
              <Button to="/brands">Explore our ventures <ArrowUpRight size={17} aria-hidden="true" /></Button>
              <Button to="/founder" variant="secondary">Meet the founder</Button>
            </div>
          </div>
          <figure className="about-hero-image"><StudioImage priority /></figure>
        </Container>
      </section>

      <section className="section section--paper">
        <Container className="reading-layout">
          <SectionHeading eyebrow="Origin story" title="Why we exist" />
          <div className="prose">
            <p>{siteConfig.name} ({siteConfig.legalName}) was founded in Ranchi on the belief that homegrown brands can set a global standard for craft, consistency and care.</p>
            <p>Each venture starts with a product rooted in a real tradition or need. We build its identity and help it reach customers through shared operations and commerce.</p>
            <p>Kavvi Sarees and Nivala Food are live. Our next venture, Uphaarly, is in development.</p>
          </div>
        </Container>
      </section>

      <CompanyPrinciples />
    </>
  );
}
