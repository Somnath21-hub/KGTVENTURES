import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Award, Compass, Quote, ShoppingBag } from 'lucide-react';
import { brands } from '../data/brands';
import { siteConfig } from '../data/siteConfig';
import Container from '../components/Container';
import Hero from '../components/Hero';
import SectionHeading from '../components/SectionHeading';
import BrandGrid from '../components/BrandGrid';
import GallerySection from '../components/GallerySection';
import CouponCard from '../components/CouponCard';
import NotifyForm from '../components/NotifyForm';
import Button from '../components/Button';
import Reveal from '../components/Reveal';

const APPROACH_PILLARS = [
  {
    num: '01',
    title: 'Craft & Quality',
    kicker: 'First-Principles Formulation',
    headline: 'Obsessive standards before scale.',
    description:
      'Every product begins with honest materials, small-batch refinement, and tactile packaging—designed to earn lifelong trust on the very first unboxing.',
    highlights: ['Authentic Materials', 'Zero-Shortcut QC', 'Signature Packaging'],
    metricTag: 'Detail-Led Studio',
    icon: Award,
  },
  {
    num: '02',
    title: 'Indian Heritage',
    kicker: 'Cultural Resonance',
    headline: 'Tradition reimagined for today.',
    description:
      'Rooted in India’s regional artistry, flavours, and textile mastery—translated into a contemporary visual language built to stand proudly anywhere in the world.',
    highlights: ['Regional Craft', 'Story-First Identity', 'Global Poise'],
    metricTag: 'India-Rooted DNA',
    icon: Compass,
  },
  {
    num: '03',
    title: 'Modern Commerce',
    kicker: 'Omnichannel Velocity',
    headline: 'Engineered for modern discovery.',
    description:
      'Seamless D2C storefronts paired with curated retail and corporate gifting—combining creative storytelling with disciplined unit economics.',
    highlights: ['Digital-First D2C', 'Curated Retail', 'Retention Loops'],
    metricTag: 'Scalable Systems',
    icon: ShoppingBag,
  },
];

/**
 * Interactive 3D glowing metric card with perspective tilt, cursor-tracking gold spotlight,
 * top specular edge highlight, and 3D-extruded typography.
 */
function Metric3DCard({ metric, index }) {
  const shouldReduceMotion = useReducedMotion();
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, mx: 50, my: 50, hovered: false });

  const handleMouseMove = (e) => {
    if (shouldReduceMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - py) * 12,
      ry: (px - 0.5) * 14,
      mx: px * 100,
      my: py * 100,
      hovered: true,
    });
  };

  const handleMouseLeave = () => {
    setTilt({ rx: 0, ry: 0, mx: 50, my: 50, hovered: false });
  };

  return (
    <Reveal delay={index * 0.08}>
      <div style={{ perspective: '1000px' }}>
        <motion.div
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          animate={
            shouldReduceMotion
              ? undefined
              : {
                  rotateX: tilt.rx,
                  rotateY: tilt.ry,
                  y: tilt.hovered ? -6 : 0,
                }
          }
          transition={{ type: 'spring', stiffness: 260, damping: 20 }}
          style={{ transformStyle: 'preserve-3d' }}
          className="group relative overflow-hidden rounded-brand border border-accent/25 bg-gradient-to-b from-white/[0.06] via-[#151518]/90 to-[#0e0e11]/95 p-8 text-center shadow-[0_20px_50px_rgba(0,0,0,0.6),0_0_40px_rgba(212,175,55,0.08)] backdrop-blur-xl transition-colors duration-500 hover:border-accent/60 hover:shadow-[0_28px_70px_rgba(0,0,0,0.75),0_0_55px_rgba(212,175,55,0.22)] md:p-12"
        >
          {/* Top specular gold edge highlight */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-accent/75 to-transparent"
          />

          {/* Ambient 3D inner gold aura */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(212,175,55,0.14)_0%,transparent_70%)] opacity-80 transition-opacity duration-500 group-hover:opacity-100"
          />

          {/* Cursor-following dynamic gold spotlight */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 transition-opacity duration-300"
            style={{
              opacity: tilt.hovered ? 1 : 0,
              background: `radial-gradient(240px circle at ${tilt.mx}% ${tilt.my}%, rgba(212, 175, 55, 0.24), transparent 72%)`,
            }}
          />

          {/* 3D floating content layer */}
          <div className="relative z-10" style={{ transform: 'translateZ(26px)' }}>
            <p className="font-serif text-4xl font-medium tracking-tight text-ink drop-shadow-[0_0_24px_rgba(212,175,55,0.42)] md:text-5xl">
              {metric.value}
            </p>
            <p className="mt-3.5 font-sans text-[11px] font-semibold uppercase tracking-[0.24em] text-accent">
              {metric.label}
            </p>
          </div>
        </motion.div>
      </div>
    </Reveal>
  );
}

/**
 * Creative, interactive 2-column studio blueprint for "How we build brands".
 */
function ApproachShowcase() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (paused || shouldReduceMotion) return undefined;
    const timer = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % APPROACH_PILLARS.length);
    }, 4500);
    return () => window.clearInterval(timer);
  }, [paused, shouldReduceMotion]);

  const active = APPROACH_PILLARS[activeIdx];
  const ActiveIcon = active.icon;

  return (
    <div
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="mt-14 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12 lg:gap-8"
    >
      {/* Left: Interactive Chapter Selector */}
      <div className="flex flex-col justify-between gap-4 lg:col-span-5">
        {APPROACH_PILLARS.map((pillar, idx) => {
          const Icon = pillar.icon;
          const isActive = idx === activeIdx;

          return (
            <button
              key={pillar.num}
              type="button"
              onClick={() => setActiveIdx(idx)}
              aria-pressed={isActive}
              className={`group relative flex w-full items-start gap-4 overflow-hidden rounded-brand border p-6 text-left transition-all duration-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                isActive
                  ? 'border-accent/65 bg-gradient-to-r from-accent/15 via-white/[0.05] to-transparent shadow-[0_18px_45px_rgba(0,0,0,0.5),0_0_30px_rgba(212,175,55,0.12)]'
                  : 'border-white/[0.08] bg-white/[0.02] hover:border-accent/35 hover:bg-white/[0.04]'
              }`}
            >
              {/* Left active gold bar */}
              <span
                aria-hidden="true"
                className={`absolute bottom-0 left-0 top-0 w-[3px] bg-accent transition-transform duration-500 origin-top ${
                  isActive ? 'scale-y-100' : 'scale-y-0 group-hover:scale-y-50'
                }`}
              />

              <div
                className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-brand border transition-colors duration-300 ${
                  isActive
                    ? 'border-accent bg-accent text-ink-dark'
                    : 'border-white/10 bg-canvas text-accent/80 group-hover:border-accent/40'
                }`}
              >
                <Icon className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />
              </div>

              <div className="flex-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-sans text-[10px] font-bold uppercase tracking-[0.24em] text-accent">
                    {pillar.num} &middot; {pillar.kicker}
                  </span>
                  <ArrowRight
                    className={`h-4 w-4 transition-all duration-300 ${
                      isActive
                        ? 'translate-x-0 text-accent opacity-100'
                        : '-translate-x-1 text-muted opacity-0 group-hover:translate-x-0 group-hover:opacity-100'
                    }`}
                    aria-hidden="true"
                  />
                </div>
                <h3 className="mt-1.5 font-serif text-xl font-medium text-ink sm:text-2xl">
                  {pillar.title}
                </h3>
              </div>
            </button>
          );
        })}
      </div>

      {/* Right: 3D Glowing Studio Stage */}
      <div className="lg:col-span-7">
        <div className="relative flex h-full min-h-[360px] flex-col justify-between overflow-hidden rounded-brand border border-accent/30 bg-gradient-to-br from-[#17171b] via-[#121215] to-[#0c0c0e] p-8 shadow-[0_28px_75px_rgba(0,0,0,0.65),0_0_50px_rgba(212,175,55,0.08)] sm:p-11">
          {/* Top specular hairline & corner ambient gold glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-accent/70 to-transparent"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-accent/15 blur-3xl"
          />

          {/* Subtle architectural blueprint grid overlay */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-[0.04]"
            style={{
              backgroundImage:
                'linear-gradient(to right, #d4af37 1px, transparent 1px), linear-gradient(to bottom, #d4af37 1px, transparent 1px)',
              backgroundSize: '42px 42px',
            }}
          />

          <AnimatePresence mode="wait">
            <motion.div
              key={active.num}
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -12 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 flex h-full flex-col justify-between"
            >
              {/* Giant watermark number */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -right-2 -top-4 select-none font-serif text-[7rem] font-bold leading-none text-accent/[0.07] sm:text-[9.5rem]"
              >
                {active.num}
              </span>

              <div>
                <div className="inline-flex items-center gap-2 rounded-full border border-accent/35 bg-accent/10 px-3.5 py-1 font-sans text-[10px] font-bold uppercase tracking-[0.22em] text-accent">
                  <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
                  {active.metricTag}
                </div>

                <div className="mt-7 flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-brand border border-accent/40 bg-canvas/80 text-accent shadow-[0_0_24px_rgba(212,175,55,0.22)]">
                    <ActiveIcon className="h-6 w-6" strokeWidth={1.4} aria-hidden="true" />
                  </div>
                  <p className="font-sans text-xs font-medium uppercase tracking-[0.22em] text-muted">
                    Pillar {active.num} / 03 &mdash; {active.title}
                  </p>
                </div>

                <h3 className="mt-6 font-serif text-3xl font-medium leading-tight text-ink sm:text-4xl">
                  {active.headline}
                </h3>

                <div className="my-5 h-[1px] w-14 bg-accent/60" aria-hidden="true" />

                <p className="max-w-xl font-sans text-sm font-light leading-[1.85] text-ink/80 sm:text-base">
                  {active.description}
                </p>
              </div>

              {/* Deliverable / Studio discipline pills */}
              <div className="mt-9 border-t border-white/[0.08] pt-6">
                <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.22em] text-muted">
                  Core Disciplines
                </p>
                <div className="mt-3 flex flex-wrap gap-2.5">
                  {active.highlights.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-brand border border-accent/25 bg-white/[0.03] px-3.5 py-1.5 font-sans text-xs font-medium text-ink/90"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

/**
 * Creative 3D-interactive Founder Spotlight card for the Home page.
 */
function FounderSpotlight({ founder, initials }) {
  const shouldReduceMotion = useReducedMotion();
  const [tilt, setTilt] = useState({ rx: 0, ry: -5, mx: 50, my: 35, hovered: false });

  const handleMouseMove = (e) => {
    if (shouldReduceMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - py) * 12,
      ry: (px - 0.5) * 14,
      mx: px * 100,
      my: py * 100,
      hovered: true,
    });
  };

  const handleMouseLeave = () => {
    setTilt({ rx: 0, ry: -5, mx: 50, my: 35, hovered: false });
  };

  return (
    <div className="relative overflow-hidden rounded-brand border border-black/15 bg-canvas p-7 text-ink shadow-[0_32px_85px_rgba(15,15,16,0.22)] sm:p-10 lg:p-14">
      {/* Top specular gold edge & ambient corner glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-accent/75 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 -top-24 h-80 w-80 rounded-full bg-accent/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -right-24 h-80 w-80 rounded-full bg-accent/10 blur-3xl"
      />

      <div className="relative z-10 grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Left: Interactive 3D Portrait */}
        <Reveal className="lg:col-span-5">
          <div className="relative mx-auto max-w-[330px]" style={{ perspective: '1100px' }}>
            <motion.div
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              animate={
                shouldReduceMotion
                  ? undefined
                  : {
                      rotateX: tilt.rx,
                      rotateY: tilt.ry,
                      y: tilt.hovered ? -6 : 0,
                    }
              }
              transition={{ type: 'spring', stiffness: 230, damping: 20 }}
              style={{ transformStyle: 'preserve-3d' }}
              className="relative"
            >
              {/* Recessed 3D gold wireframe offset frame */}
              <div
                aria-hidden="true"
                style={{ transform: 'translateZ(-22px)' }}
                className="pointer-events-none absolute -bottom-3.5 -right-3.5 h-full w-full rounded-brand border border-accent/45"
              />

              <div className="relative overflow-hidden rounded-brand border border-accent/40 bg-card shadow-[0_26px_65px_rgba(0,0,0,0.75)]">
                <div className="aspect-[3/4] overflow-hidden">
                  {founder.image ? (
                    <img
                      src={founder.image}
                      alt={`${founder.name} — ${founder.role}`}
                      className="h-full w-full object-cover object-top transition-transform duration-700"
                      loading="lazy"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center bg-canvas p-8 text-center">
                      <span className="font-serif text-6xl font-medium tracking-wider text-accent">
                        {initials}
                      </span>
                    </div>
                  )}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-canvas/85 via-transparent to-transparent"
                  />
                </div>

                {/* Cursor-tracking gold spotlight */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 transition-opacity duration-300"
                  style={{
                    opacity: tilt.hovered ? 1 : 0.35,
                    background: `radial-gradient(240px circle at ${tilt.mx}% ${tilt.my}%, rgba(212, 175, 55, 0.24), transparent 72%)`,
                  }}
                />
              </div>

              {/* Popped 3D floating tag */}
              <div
                style={{ transform: 'translateZ(34px)' }}
                className="pointer-events-none absolute -left-3 top-5 rounded-brand border border-accent/50 bg-canvas/85 px-3.5 py-1.5 shadow-[0_12px_28px_rgba(0,0,0,0.65)] backdrop-blur-md"
              >
                <span className="font-sans text-[10px] font-bold uppercase tracking-[0.22em] text-accent">
                  {founder.role}
                </span>
              </div>
            </motion.div>
          </div>
        </Reveal>

        {/* Right: Editorial Founder Bio & Executive Highlights */}
        <Reveal delay={0.1} className="lg:col-span-7">
          <div className="inline-flex items-center gap-2.5 rounded-full border border-accent/55 bg-accent/15 px-4 py-1.5 font-sans text-[11px] font-bold uppercase tracking-[0.24em] text-accent shadow-[0_0_24px_rgba(212,175,55,0.22)]">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
            <span>From the Founder&apos;s Desk</span>
          </div>

          <h2 className="mt-4 font-serif text-4xl font-medium tracking-tight text-ink sm:text-5xl">
            {founder.name.split(' ')[0]}{' '}
            <span className="italic text-accent">{founder.name.split(' ').slice(1).join(' ')}</span>
          </h2>

          {/* Executive metadata pills */}
          <div className="mt-5 flex flex-wrap gap-2.5">
            {[founder.role, founder.location, `Backed by ${founder.backedBy}`].map((chip) => (
              <span
                key={chip}
                className="rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1 font-sans text-[11px] font-medium uppercase tracking-[0.16em] text-ink/80"
              >
                {chip}
              </span>
            ))}
          </div>

          {/* Styled quote panel */}
          <div className="mt-7 rounded-brand border border-accent/25 bg-white/[0.03] p-5 sm:p-6">
            <Quote className="h-5 w-5 text-accent/70" aria-hidden="true" />
            <blockquote className="mt-3 font-serif text-lg italic leading-relaxed text-ink/90 sm:text-xl">
              &ldquo;{founder.quote}&rdquo;
            </blockquote>
          </div>

          <p className="mt-6 font-sans text-sm font-light leading-[1.85] text-muted sm:text-base">
            {founder.shortBio}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Button variant="primary" to="/founder">
              Read Full Story
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
            <Button variant="secondary" to="/contact">
              Connect
            </Button>
          </div>
        </Reveal>
      </div>
    </div>
  );
}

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

      {/* 3. Key Metrics Strip & Numbered Coupons */}
      <section className="relative bg-canvas/75 py-16 backdrop-blur-[2px] md:py-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(212,175,55,0.08)_0%,transparent_65%)]"
        />
        <Container className="relative z-10">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-3 lg:gap-7">
            {siteConfig.metrics.map((metric, idx) => (
              <Metric3DCard key={metric.label} metric={metric} index={idx} />
            ))}
          </div>

          {siteConfig.coupons?.length > 0 && (
            <div className="mt-14 border-t border-white/[0.08] pt-12 md:mt-16 md:pt-14">
              <Reveal>
                <div className="flex flex-wrap items-end justify-between gap-4">
                  <div>
                    <div className="inline-flex items-center gap-3 font-sans text-[11px] font-medium uppercase tracking-[0.28em] text-accent">
                      <span className="h-[1px] w-8 bg-accent/60" aria-hidden="true" />
                      <span>Festive Privileges</span>
                    </div>
                    <h2 className="mt-3 font-serif text-3xl font-medium tracking-tight text-ink sm:text-4xl">
                      Exclusive Brand Coupons
                    </h2>
                  </div>
                  <p className="font-sans text-xs uppercase tracking-[0.2em] text-muted">
                    Click any card to copy code
                  </p>
                </div>
              </Reveal>

              <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
                {siteConfig.coupons.map((coupon, idx) => (
                  <CouponCard key={coupon.code} coupon={coupon} index={idx} />
                ))}
              </div>
            </div>
          )}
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

      {/* 5. How We Build Brands (Creative Interactive Studio Showcase) */}
      <section
        id="approach"
        className="grain-overlay relative border-b border-white/[0.06] bg-canvas/85 py-24 backdrop-blur-sm sm:py-32"
      >
        <Container className="relative z-10">
          <Reveal>
            <SectionHeading
              eyebrow="Approach"
              title="How we build brands"
              description="Where timeless Indian craft meets studio precision and modern commercial scale."
            />
          </Reveal>

          <Reveal delay={0.08}>
            <ApproachShowcase />
          </Reveal>
        </Container>
      </section>

      {/* 6. Founder Highlight (Elevated 3D Spotlight Card on Warm Ivory contrast band) */}
      <section id="founder" className="relative bg-ivory py-24 text-ink-dark sm:py-32">
        <Container>
          <FounderSpotlight founder={founder} initials={founderInitials} />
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
