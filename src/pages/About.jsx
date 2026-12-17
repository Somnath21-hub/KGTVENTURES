import { ArrowUpRight, Heart, Lightbulb, Star, Users } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import Button from '../components/Button';
import Container from '../components/Container';
import SectionHeading from '../components/SectionHeading';

const values = [
  { icon: Heart, title: 'Authenticity', description: 'Work with genuine Indian craft traditions and choose materials that honour them.' },
  { icon: Star, title: 'Quality', description: 'Hold sourcing, production and packaging to the same standard.' },
  { icon: Users, title: 'Customers first', description: 'Build for everyday households and care about every interaction along the way.' },
  { icon: Lightbulb, title: 'Modern thinking', description: 'Pair traditional products with direct-to-consumer distribution and contemporary design.' },
];

export default function About() {
  return (
    <>
      <section className="section page-start about-intro">
        <Container className="about-hero-layout">
          <div>
            <SectionHeading as="h1" eyebrow="About KGT Ventures" title={<>Indian heritage.<br /><em>Enduring brands.</em></>}
              description="We build consumer brands around the ingenuity of India’s makers and the products people return to." />
            <div className="button-row">
              <Button to="/brands">Explore our ventures <ArrowUpRight size={17} aria-hidden="true" /></Button>
              <Button to="/founder" variant="secondary">Meet the founder</Button>
            </div>
          </div>
          <figure className="about-hero-image">
            <img src="/images/heritage-editorial-960.webp"
              srcSet="/images/heritage-editorial-480.webp 480w, /images/heritage-editorial-720.webp 720w, /images/heritage-editorial-960.webp 960w"
              sizes="(max-width: 759px) calc(100vw - 40px), 40vw"
              width={960} height={800} alt="A bronze silk saree in a sandstone courtyard" />
          </figure>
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

      <section className="section section--surface">
        <Container>
          <SectionHeading title="Mission & vision" />
          <div className="information-grid information-grid--two">
            <article className="information-card">
              <p className="eyebrow">Mission</p>
              <h3>Build Indian brands people love and trust.</h3>
              <p>Start with authentic products and follow through with thoughtful design and disciplined distribution.</p>
            </article>
            <article className="information-card">
              <p className="eyebrow">Vision</p>
              <h3>Set a standard for Indian consumer brands.</h3>
              <p>Build an enduring portfolio known for quality and customer care across categories.</p>
            </article>
          </div>
        </Container>
      </section>

      <section className="section">
        <Container>
          <SectionHeading title="Our values" />
          <div className="information-grid information-grid--four">
            {values.map(({ icon: Icon, title, description }) => (
              <article className="information-card" key={title}>
                <Icon size={22} aria-hidden="true" />
                <h3>{title}</h3><p>{description}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
