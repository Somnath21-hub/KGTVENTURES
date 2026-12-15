import { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { ArrowRight, Award, Compass, ShoppingBag } from 'lucide-react';
import { brands } from '../data/brands';
import { siteConfig } from '../data/siteConfig';
import Container from '../components/Container';
import Hero from '../components/Hero';
import SectionHeading from '../components/SectionHeading';
import BrandGrid from '../components/BrandGrid';
import GallerySection from '../components/GallerySection';
import NotifyForm from '../components/NotifyForm';
import Button from '../components/Button';
import Reveal from '../components/Reveal';

const APPROACH_PILLARS = [
  {
    num: '01',
    title: 'Craft & Quality',
    description:
      'Obsessive standards and authentic materials. Every product earns the trust it asks for.',
    icon: Award,
  },
  {
    num: '02',
    title: 'Indian Heritage',
    description:
      'Rooted in India’s cultural sensibilities, regional craft traditions, and modern aspiration.',
    icon: Compass,
  },
  {
    num: '03',
    title: 'Modern Commerce',
    description:
      'Strategic D2C and omnichannel distribution—built for how India discovers and shops today.',
    icon: ShoppingBag,
  },
];

/**
 * Landing page mirroring all sections from kgtventures.in:
 * Hero -> Trust Strip -> Metrics -> Our Ventures -> How We Build -> Founder Highlight -> Notify -> Collaborate CTA.
 */
export default function Home({ ready = true }) {
  const { hash } = useLocation();
  const { founder } = siteConfig;

  const founderInitials = founder.name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.replace('#', ''));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    }
  }, [hash]);

  const pageTitle = `${siteConfig.name} — ${siteConfig.tagline}`;
  const pageDescription = siteConfig.description;

  return (
    <>
      <Helmet>
        <title>{pageTitle}</title>
        <meta name="description" content={pageDescription} />
        <meta property="og:title" content={pageTitle} />
        <meta property="og:description" content={pageDescription} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={siteConfig.siteUrl} />
        <meta property="og:image" content={siteConfig.ogImage} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={pageTitle} />
        <meta name="twitter:description" content={pageDescription} />
      </Helmet>

      {/* 1. Hero (over 3D Three.js canvas) */}
      <Hero ready={ready} />

      {/* 2. Trust Strip Marquee */}
      <section
        aria-label="Brand House Highlights"
        className="border-y border-white/[0.06] bg-canvas/85 py-5 backdrop-blur-sm"
      >
        <div className="marquee-container">
          <div className="marquee-track">
            {[0, 1, 2].map((groupIndex) => (
              <div
                key={groupIndex}
                aria-hidden={groupIndex > 0}
                className="flex items-center gap-10 px-5 md:gap-16 md:px-8"
              >
                {siteConfig.trustStrip.map((label, idx) => (
                  <span
                    key={`${groupIndex}-${idx}`}
                    className="flex items-center gap-6 whitespace-nowrap"
                  >
                    <span className="font-sans text-[11px] font-light uppercase tracking-[0.28em] text-ink/40">
                      {label}
                    </span>
                    <span className="h-1 w-1 rounded-full bg-accent/45" aria-hidden="true" />
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Key Metrics Strip */}
      <section className="bg-canvas/80 py-16 backdrop-blur-[2px] md:py-24">
        <Container>
          <div className="grid grid-cols-1 border border-white/[0.06] sm:grid-cols-3">
            {siteConfig.metrics.map((metric, idx) => (
              <Reveal key={metric.label} delay={idx * 0.08}>
                <div
                  className={`p-8 text-center md:p-12 ${
                    idx < siteConfig.metrics.length - 1
                      ? 'border-b border-white/[0.06] sm:border-b-0 sm:border-r'
                      : ''
                  }`}
                >
                  <p className="font-serif text-3xl font-medium tracking-tight text-ink md:text-5xl">
                    {metric.value}
                  </p>
                  <p className="mt-3 font-sans text-[11px] font-medium uppercase tracking-[0.22em] text-accent/80">
                    {metric.label}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <div className="glow-divider" aria-hidden="true" />

      {/* 4. Our Ventures (data-driven from src/data/brands.js) */}
      <section
        id="brands"
        className="grain-overlay relative border-b border-white/[0.06] bg-canvas/75 py-24 backdrop-blur-[2px] sm:py-32"
      >
        <Container className="relative z-10">
          <Reveal>
            <div className="flex flex-wrap items-end justify-between gap-6">
              <SectionHeading
                eyebrow="Portfolio"
                title="Our Ventures"
                description="Distinct consumer brands built from the ground up with patience, craft, and purpose."
              />
              <Link
                to="/brands"
                className="group inline-flex items-center gap-2 font-sans text-[11px] font-medium uppercase tracking-[0.22em] text-muted transition-colors hover:text-accent"
              >
                View All
                <ArrowRight
                  className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </Reveal>

          <div className="mt-14">
            <BrandGrid brands={brands} headingAs="h3" />
          </div>

          <Reveal delay={0.1}>
            <p className="mt-12 font-sans text-xs uppercase tracking-[0.22em] text-muted">
              More ventures coming soon.
            </p>
          </Reveal>
        </Container>
      </section>

      {/* 4b. Gallery / Inventory */}
      <GallerySection />

      {/* 5. How We Build Brands */}
      <section
        id="approach"
        className="grain-overlay relative border-b border-white/[0.06] bg-canvas/85 py-24 backdrop-blur-sm sm:py-32"
      >
        <Container className="relative z-10">
          <Reveal>
            <SectionHeading eyebrow="Approach" title="How we build brands" />
          </Reveal>

          <div className="mt-14 grid grid-cols-1 border border-white/[0.06] md:grid-cols-3">
            {APPROACH_PILLARS.map((pillar, index) => {
              const Icon = pillar.icon;
              return (
                <Reveal key={pillar.title} delay={index * 0.08} className="h-full">
                  <div
                    className={`glass-card h-full p-8 md:p-11 ${
                      index < APPROACH_PILLARS.length - 1
                        ? 'border-b border-white/[0.06] md:border-b-0 md:border-r'
                        : ''
                    }`}
                  >
                    <span className="font-sans text-[11px] font-medium tracking-[0.2em] text-accent/70">
                      {pillar.num}
                    </span>
                    <div className="mt-5">
                      <Icon className="h-6 w-6 text-accent/80" strokeWidth={1.35} aria-hidden="true" />
                    </div>
                    <h3 className="mt-5 font-serif text-xl font-medium text-ink">
                      {pillar.title}
                    </h3>
                    <div className="my-4 h-[1px] w-7 bg-accent/30" aria-hidden="true" />
                    <p className="font-sans text-sm font-light leading-[1.8] text-muted">
                      {pillar.description}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </Container>
      </section>

      {/* 6. Founder Highlight (Warm Ivory contrast section matching kgtventures.in) */}
      <section id="founder" className="relative bg-ivory py-24 text-ink-dark sm:py-32">
        <Container>
          <div className="grid grid-cols-1 items-center gap-12 md:grid-cols-12 md:gap-10">
            <Reveal className="md:col-span-4">
              <div className="relative mx-auto max-w-[290px] md:mx-0 md:max-w-none">
                <div className="aspect-[3/4] overflow-hidden rounded-brand border border-black/10 bg-canvas">
                  {founder.image ? (
                    <img
                      src={founder.image}
                      alt={`${founder.name} — ${founder.role}`}
                      className="h-full w-full object-cover object-top"
                      loading="lazy"
                    />
                  ) : (
                    /* PLACEHOLDER: Replace founder.image in src/data/siteConfig.js */
                    <div className="flex h-full w-full flex-col items-center justify-center bg-canvas p-8 text-center">
                      <span className="font-serif text-6xl font-medium tracking-wider text-accent">
                        {founderInitials}
                      </span>
                      <span className="mt-4 font-sans text-[10px] uppercase tracking-[0.28em] text-muted">
                        Portrait Placeholder
                      </span>
                    </div>
                  )}
                </div>
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-3 -right-3 -z-10 h-full w-full rounded-brand border border-accent/35"
                />
              </div>
            </Reveal>

            <div className="hidden md:col-span-1 md:block" />

            <Reveal delay={0.12} className="md:col-span-7">
              <div className="inline-flex items-center gap-3 font-sans text-[11px] font-medium uppercase tracking-[0.28em] text-accent-hover">
                <span className="h-[1px] w-8 bg-accent/60" aria-hidden="true" />
                <span>Founder</span>
              </div>

              <h2 className="mt-4 font-serif text-3xl font-medium tracking-tight text-ink-dark sm:text-5xl">
                {founder.name}
              </h2>
              <p className="mt-1.5 font-sans text-xs uppercase tracking-[0.18em] text-muted-dark">
                {founder.role} &middot; {founder.location}
              </p>

              <div className="mt-5 h-[1px] w-10 bg-accent/60" aria-hidden="true" />

              <blockquote className="mt-7 border-l-2 border-accent/50 pl-5 font-serif text-lg italic leading-relaxed text-ink-dark/80 sm:text-xl">
                &ldquo;{founder.quote}&rdquo;
              </blockquote>

              {/* PLACEHOLDER: Update founder.shortBio in src/data/siteConfig.js */}
              <p className="mt-5 font-sans text-sm font-light leading-[1.85] text-muted-dark sm:text-base">
                {founder.shortBio}
              </p>

              <Link
                to="/founder"
                className="group mt-7 inline-flex items-center gap-2 font-sans text-[11px] font-bold uppercase tracking-[0.22em] text-ink-dark transition-colors duration-300 hover:text-accent-hover"
              >
                Full Story
                <ArrowRight
                  className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* 7. Early Access / Notify Band */}
      <section
        id="notify"
        className="grain-overlay relative border-b border-white/[0.06] bg-canvas/85 py-20 backdrop-blur-sm sm:py-24"
      >
        <Container className="relative z-10">
          <Reveal>
            <div className="glass-card rounded-brand p-8 sm:p-12">
              <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
                <div className="lg:col-span-6">
                  <div className="inline-flex items-center gap-3 font-sans text-[11px] font-medium uppercase tracking-[0.28em] text-accent">
                    <span className="h-[1px] w-8 bg-accent/60" aria-hidden="true" />
                    <span>Early Access</span>
                  </div>
                  <h2 className="mt-4 font-serif text-3xl font-medium tracking-tight text-ink sm:text-4xl">
                    Be the first to know when Uphaarly launches.
                  </h2>
                  <p className="mt-3 font-sans text-sm font-light text-muted sm:text-base">
                    Leave your email and we&apos;ll write to you only when there&apos;s something
                    meaningful to share.
                  </p>
                </div>
                <div className="lg:col-span-6">
                  <NotifyForm brandName="Uphaarly" buttonLabel="Subscribe" />
                </div>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* 8. Partnership / Collaborate CTA Band (matching kgtventures.in) */}
      <section className="grain-overlay relative bg-canvas/80 py-24 text-center backdrop-blur-sm sm:py-32">
        <Container className="relative z-10">
          <Reveal>
            <p className="font-sans text-[11px] font-medium uppercase tracking-[0.3em] text-accent/80">
              Collaborate
            </p>
            <h2 className="mx-auto mt-5 max-w-2xl font-serif text-3xl font-medium leading-[1.08] tracking-tight text-ink sm:text-5xl">
              Let&apos;s build something extraordinary
            </h2>
            <p className="mx-auto mt-5 max-w-md font-sans text-sm font-light leading-[1.8] text-muted">
              Distribution. Retail. Strategic partnerships. Collaborations. We&apos;re always open.
            </p>
            <div className="mt-9 flex justify-center">
              <Button variant="primary" to="/contact">
                Start a Conversation
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
