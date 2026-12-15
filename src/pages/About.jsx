import { Helmet } from 'react-helmet-async';
import { Heart, Lightbulb, Star, Users } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import Container from '../components/Container';
import SectionHeading from '../components/SectionHeading';
import Button from '../components/Button';
import Reveal from '../components/Reveal';

/* PLACEHOLDER: Update mission & vision cards as needed */
const MISSION_VISION = [
  {
    num: '01',
    label: 'Mission',
    heading: 'Build premium Indian brands that people genuinely love and trust.',
    body: 'Authentic products. Modern D2C strategy. Thoughtful design. Disciplined distribution.',
  },
  {
    num: '02',
    label: 'Vision',
    heading: 'Become India’s most trusted consumer brand house — heritage meets excellence.',
    body: 'A portfolio of enduring brands setting the standard for quality and customer care across categories.',
  },
];

/* PLACEHOLDER: Update company values copy to reflect KGT Ventures' finalized principles */
const VALUES = [
  {
    icon: Heart,
    title: 'Authenticity',
    description:
      'Every product reflects genuine Indian craft sensibilities and honest material choices.',
  },
  {
    icon: Star,
    title: 'Quality',
    description:
      'No shortcuts. Every detail earns the trust it asks for—from sourcing through packaging.',
  },
  {
    icon: Users,
    title: 'Customer First',
    description:
      'Every touchpoint designed to delight. Brands built for real households, not fleeting hype.',
  },
  {
    icon: Lightbulb,
    title: 'Modern Thinking',
    description:
      'Traditional values meet contemporary D2C execution—creating brands that resonate across generations.',
  },
];

/**
 * About page matching the section structure of kgtventures.in/about:
 * Hero -> Origin Story -> Mission & Vision -> Values.
 */
export default function About() {
  const pageTitle = `About | ${siteConfig.name}`;
  const pageDescription =
    'Learn about KGT Ventures (Kunal Gupta Technologies), our story, mission, vision, and core values.';

  return (
    <>
      <Helmet>
        <title>{pageTitle}</title>
        <meta name="description" content={pageDescription} />
        <meta property="og:title" content={pageTitle} />
        <meta property="og:description" content={pageDescription} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={`${siteConfig.siteUrl}/about`} />
        <meta name="twitter:card" content="summary" />
        <meta name="twitter:title" content={pageTitle} />
        <meta name="twitter:description" content={pageDescription} />
      </Helmet>

      {/* About Hero */}
      <section className="border-b border-white/[0.06] bg-canvas/75 pb-20 pt-32 backdrop-blur-[2px] sm:pb-28 sm:pt-40">
        <Container>
          <Reveal>
            <div className="inline-flex items-center gap-3 font-sans text-[11px] font-medium uppercase tracking-[0.28em] text-accent">
              <span className="h-[1px] w-8 bg-accent/60" aria-hidden="true" />
              <span>About</span>
            </div>
            <h1 className="mt-5 font-serif text-4xl font-medium leading-[1.02] tracking-tight text-ink sm:text-6xl lg:text-7xl">
              The story behind <span className="italic">{siteConfig.name}</span>
            </h1>
          </Reveal>
        </Container>
      </section>

      {/* Origin Story (Warm Ivory band) */}
      <section className="bg-ivory py-20 text-ink-dark sm:py-28">
        <Container>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <Reveal>
                <SectionHeading eyebrow="Origin Story" title="Why we exist" tone="light" />
              </Reveal>
            </div>
            <div className="lg:col-span-8">
              <Reveal delay={0.1}>
                {/* PLACEHOLDER: Replace with your finalized company story */}
                <div className="space-y-5 font-sans text-base font-light leading-[1.85] text-muted-dark sm:text-lg">
                  <p>
                    {siteConfig.name} ({siteConfig.legalName}) was founded with a straightforward
                    conviction: India deserves homegrown consumer brands that rival the world&apos;s
                    finest in craft, consistency, and care.
                  </p>
                  <p>
                    We operate as a focused brand house. Each venture under {siteConfig.name}{' '}
                    begins with a clear consumer truth, builds an authentic identity, and scales on
                    shared operational and modern commerce foundations.
                  </p>
                  <p>
                    Our first venture, Uphaarly, is currently in development—laying the groundwork
                    for a thoughtful family of brands built with patience and intent.
                  </p>
                </div>
              </Reveal>
            </div>
          </div>
        </Container>
      </section>

      {/* Mission & Vision (Dark Glass 2-column section) */}
      <section className="grain-overlay relative border-y border-white/[0.06] bg-canvas/85 py-20 backdrop-blur-sm sm:py-28">
        <Container className="relative z-10">
          <Reveal>
            <SectionHeading eyebrow="Direction" title="Mission & Vision" />
          </Reveal>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
            {MISSION_VISION.map((item, idx) => (
              <Reveal key={item.num} delay={idx * 0.08}>
                <div className="glass-card h-full rounded-brand p-8 sm:p-11">
                  <div className="flex items-center gap-3">
                    <span className="font-sans text-[11px] font-medium tracking-[0.2em] text-accent">
                      {item.num}
                    </span>
                    <span className="font-sans text-[11px] font-medium uppercase tracking-[0.25em] text-accent/80">
                      {item.label}
                    </span>
                  </div>
                  <h3 className="mt-6 font-serif text-2xl font-medium leading-snug text-ink sm:text-3xl">
                    {item.heading}
                  </h3>
                  <p className="mt-4 font-sans text-sm font-light leading-[1.8] text-muted sm:text-base">
                    {item.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* Values (Warm Ivory band) */}
      <section className="bg-ivory py-20 text-ink-dark sm:py-28">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="Principles"
              title="Our Values"
              description="Four operating commitments shared across every brand we build."
              tone="light"
            />
          </Reveal>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
            {VALUES.map((value, index) => {
              const Icon = value.icon;
              return (
                <Reveal key={value.title} delay={index * 0.06}>
                  <div className="h-full rounded-brand border border-black/10 bg-white/80 p-7 transition-colors duration-300 hover:border-accent sm:p-8">
                    <div className="inline-flex h-10 w-10 items-center justify-center rounded-brand border border-accent/30 bg-canvas text-accent">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="mt-5 font-serif text-2xl font-medium text-ink-dark">
                      {value.title}
                    </h3>
                    <p className="mt-3 font-sans text-sm font-light leading-relaxed text-muted-dark sm:text-base">
                      {value.description}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>

          <Reveal delay={0.1}>
            <div className="mt-14 flex flex-wrap items-center gap-4">
              <Button variant="primary" to="/brands">
                Explore Our Ventures
              </Button>
              <Button
                variant="secondary"
                to="/founder"
                className="border-black/20 text-ink-dark hover:border-accent-hover hover:text-accent-hover"
              >
                Meet the Founder
              </Button>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
