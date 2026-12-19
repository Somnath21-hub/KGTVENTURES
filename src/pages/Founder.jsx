import { useEffect, useRef, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import gsap from 'gsap';
import { ArrowDown, ArrowRight, Award, Compass, Feather, Layers } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import Container from '../components/Container';
import SectionHeading from '../components/SectionHeading';
import Button from '../components/Button';
import Reveal from '../components/Reveal';

const PILLAR_ICONS = [Feather, Award, Compass, Layers];

/**
 * Interactive 3D Portrait Showcase with multi-plane translateZ depth,
 * cursor-tracking spotlight sheen, and spring 3D tilt.
 */
function FounderPortrait3D({ founder, initials }) {
  const shouldReduceMotion = useReducedMotion();
  const [tilt, setTilt] = useState({ rx: 0, ry: -6, mx: 50, my: 35, hovered: false });

  const handleMouseMove = (e) => {
    if (shouldReduceMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - py) * 14,
      ry: (px - 0.5) * 16,
      mx: px * 100,
      my: py * 100,
      hovered: true,
    });
  };

  const handleMouseLeave = () => {
    setTilt({ rx: 0, ry: -6, mx: 50, my: 35, hovered: false });
  };

  return (
    <div className="relative mx-auto max-w-[370px]" style={{ perspective: '1200px' }}>
      {/* Ambient gold 3D aura behind portrait */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-6 rounded-brand bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.28)_0%,transparent_68%)] blur-2xl"
      />

      <motion.div
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        animate={
          shouldReduceMotion
            ? undefined
            : {
                rotateX: tilt.rx,
                rotateY: tilt.ry,
                y: tilt.hovered ? -8 : 0,
              }
        }
        transition={{ type: 'spring', stiffness: 220, damping: 20 }}
        style={{ transformStyle: 'preserve-3d' }}
        className="relative"
      >
        {/* Back layer: Recessed 3D gold wireframe frame */}
        <div
          aria-hidden="true"
          style={{ transform: 'translateZ(-24px)' }}
          className="pointer-events-none absolute -bottom-4 -right-4 h-full w-full rounded-brand border border-accent/45 shadow-[0_0_30px_rgba(212,175,55,0.14)]"
        />

        {/* Mid layer: Main framed portrait */}
        <div className="relative overflow-hidden rounded-brand border border-accent/45 bg-card shadow-[0_32px_85px_rgba(0,0,0,0.8)]">
          <div className="aspect-[2/3] overflow-hidden">
            {founder.image ? (
              <img
                src={founder.image}
                alt={`${founder.name} — ${founder.role}`}
                className="h-full w-full object-cover object-[50%_36%] transition-transform duration-700"
                loading="eager"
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
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-canvas/90 via-transparent to-transparent"
            />
          </div>

          {/* Interactive cursor-tracking specular sheen across portrait */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 transition-opacity duration-300"
            style={{
              opacity: tilt.hovered ? 1 : 0.45,
              background: `radial-gradient(280px circle at ${tilt.mx}% ${tilt.my}%, rgba(212, 175, 55, 0.22), transparent 70%)`,
            }}
          />
        </div>

        {/* Front floating 3D badge popped forward in Z-space */}
        <div
          style={{ transform: 'translateZ(38px)' }}
          className="pointer-events-none absolute -left-3 top-5 rounded-brand border border-accent/50 bg-canvas/85 px-3.5 py-2 shadow-[0_14px_30px_rgba(0,0,0,0.65)] backdrop-blur-md"
        >
          <span className="font-sans text-[10px] font-bold uppercase tracking-[0.24em] text-accent">
            KGT &middot; Founder
          </span>
        </div>

        {/* Front floating glass nameplate popped forward in Z-space */}
        <div
          style={{ transform: 'translateZ(42px)' }}
          className="pointer-events-none absolute inset-x-3 bottom-3 rounded-brand border border-accent/35 bg-canvas/85 p-4 shadow-[0_18px_40px_rgba(0,0,0,0.75)] backdrop-blur-md"
        >
          <p className="font-sans text-[10px] font-bold uppercase tracking-[0.22em] text-accent">
            {founder.role}
          </p>
          <p className="mt-1 font-serif text-base font-medium text-ink">{founder.focus}</p>
        </div>
      </motion.div>
    </div>
  );
}

/**
 * Interactive 3D glowing card for Founder operating principles.
 */
function Philosophy3DCard({ item, index }) {
  const shouldReduceMotion = useReducedMotion();
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, mx: 50, my: 50, hovered: false });
  const Icon = PILLAR_ICONS[index % PILLAR_ICONS.length];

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

  return (
    <Reveal delay={index * 0.08} className="h-full">
      <div className="h-full" style={{ perspective: '1000px' }}>
        <motion.div
          onMouseMove={handleMouseMove}
          onMouseLeave={() => setTilt({ rx: 0, ry: 0, mx: 50, my: 50, hovered: false })}
          animate={
            shouldReduceMotion
              ? undefined
              : { rotateX: tilt.rx, rotateY: tilt.ry, y: tilt.hovered ? -8 : 0 }
          }
          transition={{ type: 'spring', stiffness: 250, damping: 20 }}
          style={{ transformStyle: 'preserve-3d' }}
          className="group relative flex h-full flex-col justify-between overflow-hidden rounded-brand border border-accent/25 bg-gradient-to-b from-white/[0.06] via-[#151518]/95 to-[#0e0e11] p-8 shadow-[0_22px_55px_rgba(0,0,0,0.6),0_0_36px_rgba(212,175,55,0.08)] transition-colors duration-500 hover:border-accent/65 hover:shadow-[0_28px_70px_rgba(0,0,0,0.75),0_0_55px_rgba(212,175,55,0.22)]"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-accent/75 to-transparent"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 transition-opacity duration-300"
            style={{
              opacity: tilt.hovered ? 1 : 0,
              background: `radial-gradient(240px circle at ${tilt.mx}% ${tilt.my}%, rgba(212, 175, 55, 0.24), transparent 72%)`,
            }}
          />

          <span
            aria-hidden="true"
            className="pointer-events-none absolute right-5 top-3 select-none font-serif text-6xl font-bold text-accent/[0.09]"
          >
            0{index + 1}
          </span>

          <div className="relative z-10" style={{ transform: 'translateZ(26px)' }}>
            <div className="inline-flex h-11 w-11 items-center justify-center rounded-brand border border-accent/35 bg-canvas/85 text-accent shadow-[0_0_20px_rgba(212,175,55,0.22)]">
              <Icon className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
            </div>
            <h3 className="mt-6 font-serif text-2xl font-medium text-ink">{item.title}</h3>
            <div className="my-4 h-[1px] w-10 bg-accent/50" aria-hidden="true" />
            <p className="font-sans text-sm font-light leading-[1.85] text-muted">
              {item.description}
            </p>
          </div>
        </motion.div>
      </div>
    </Reveal>
  );
}

/**
 * Creative, 3D-interactive Founder page:
 * Editorial Split Hero with 3D Multi-Plane Portrait -> Executive Bio & Dossier -> 3D Philosophy Cards -> Interactive 3D Journey Stage.
 */
export default function Founder() {
  const { founder } = siteConfig;
  const heroRef = useRef(null);
  const [activeMilestone, setActiveMilestone] = useState(0);
  const [stageTilt, setStageTilt] = useState({ rx: 0, ry: 0, mx: 50, my: 50, hovered: false });
  const shouldReduceMotion = useReducedMotion();

  const initials = founder.name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  useEffect(() => {
    if (shouldReduceMotion || !heroRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from('.founder-hero-stagger', {
        y: 26,
        opacity: 0,
        duration: 0.85,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });
    }, heroRef);
    return () => ctx.revert();
  }, [shouldReduceMotion]);

  const scrollToStory = () => {
    const el = document.getElementById('founder-story');
    if (el) el.scrollIntoView({ behavior: shouldReduceMotion ? 'auto' : 'smooth' });
  };

  const handleStageMove = (e) => {
    if (shouldReduceMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setStageTilt({
      rx: (0.5 - py) * 7,
      ry: (px - 0.5) * 9,
      mx: px * 100,
      my: py * 100,
      hovered: true,
    });
  };

  const pageTitle = `${founder.name} — Founder | ${siteConfig.name}`;
  const pageDescription = `Meet ${founder.name}, ${founder.role} of ${siteConfig.name} (${siteConfig.legalName}).`;

  return (
    <>
      <Helmet>
        <title>{pageTitle}</title>
        <meta name="description" content={pageDescription} />
        <meta property="og:title" content={pageTitle} />
        <meta property="og:description" content={pageDescription} />
        <meta property="og:type" content="profile" />
        <meta property="og:url" content={`${siteConfig.siteUrl}/founder`} />
        <meta name="twitter:card" content="summary" />
        <meta name="twitter:title" content={pageTitle} />
        <meta name="twitter:description" content={pageDescription} />
      </Helmet>

      {/* 1. Split Editorial Founder Hero (translucent so 3D silk wave shines behind) */}
      <section
        ref={heroRef}
        className="relative overflow-hidden border-b border-white/[0.06] bg-canvas/55 pb-20 pt-32 backdrop-blur-[1px] sm:pb-28 sm:pt-40"
      >
        <Container className="relative z-10">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-12">
            {/* Left: Editorial Intro */}
            <div className="lg:col-span-7">
              <div className="founder-hero-stagger inline-flex items-center gap-2.5 rounded-full border border-accent/55 bg-accent/15 px-4 py-1.5 font-sans text-[11px] font-bold uppercase tracking-[0.26em] text-accent shadow-[0_0_26px_rgba(212,175,55,0.25)]">
                <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
                <span>From the Founder&apos;s Desk</span>
              </div>

              <h1 className="founder-hero-stagger mt-6 font-serif text-5xl font-medium leading-[1.02] tracking-tight text-ink sm:text-6xl lg:text-7xl">
                {founder.name.split(' ')[0]}{' '}
                <span className="italic text-accent drop-shadow-[0_0_24px_rgba(212,175,55,0.28)]">
                  {founder.name.split(' ').slice(1).join(' ')}
                </span>
              </h1>

              <p className="founder-hero-stagger mt-4 font-sans text-xs font-semibold uppercase tracking-[0.24em] text-muted">
                {founder.role} &middot; {founder.age} &middot; {founder.location}
              </p>

              <blockquote className="founder-hero-stagger mt-8 max-w-xl border-l-2 border-accent/60 pl-5 font-serif text-xl italic leading-relaxed text-ink/90 sm:text-2xl">
                &ldquo;{founder.quote}&rdquo;
              </blockquote>

              <div className="founder-hero-stagger mt-10 flex flex-wrap items-center gap-4">
                <Button variant="primary" onClick={scrollToStory}>
                  Read the Story
                  <ArrowDown className="h-4 w-4" aria-hidden="true" />
                </Button>
                <Button variant="secondary" to="/contact">
                  Connect Directly
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
              </div>
            </div>

            {/* Right: 3D Multi-Plane Portrait Showcase */}
            <div className="founder-hero-stagger lg:col-span-5">
              <FounderPortrait3D founder={founder} initials={initials} />
            </div>
          </div>
        </Container>
      </section>

      {/* 2. Executive Dossier & Story (Warm Ivory editorial contrast) */}
      <section id="founder-story" className="bg-ivory py-20 text-ink-dark sm:py-28">
        <Container>
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-14">
            <Reveal className="lg:col-span-4">
              <div className="rounded-brand border border-black/10 bg-white/90 p-7 shadow-[0_18px_50px_rgba(15,15,16,0.08)]">
                <p className="font-sans text-[10px] font-bold uppercase tracking-[0.26em] text-accent-hover">
                  Executive Profile
                </p>
                <h2 className="mt-2 font-serif text-2xl font-medium text-ink-dark">
                  {founder.name}
                </h2>
                <div className="my-5 h-[1px] w-10 bg-accent/60" aria-hidden="true" />

                <dl className="space-y-4">
                  <div className="flex items-center justify-between border-b border-black/[0.06] pb-3">
                    <dt className="font-sans text-[10px] uppercase tracking-[0.2em] text-muted-dark">
                      Role
                    </dt>
                    <dd className="font-sans text-xs font-semibold text-ink-dark">
                      {founder.role}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between border-b border-black/[0.06] pb-3">
                    <dt className="font-sans text-[10px] uppercase tracking-[0.2em] text-muted-dark">
                      Company
                    </dt>
                    <dd className="font-sans text-xs font-semibold text-ink-dark">
                      {founder.company}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between border-b border-black/[0.06] pb-3">
                    <dt className="font-sans text-[10px] uppercase tracking-[0.2em] text-muted-dark">
                      Backed By
                    </dt>
                    <dd className="font-sans text-xs font-semibold text-ink-dark">
                      {founder.backedBy}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between">
                    <dt className="font-sans text-[10px] uppercase tracking-[0.2em] text-muted-dark">
                      Location
                    </dt>
                    <dd className="font-sans text-xs font-semibold text-ink-dark">
                      {founder.shortLocation}
                    </dd>
                  </div>
                </dl>
              </div>
            </Reveal>

            <div className="hidden lg:col-span-1 lg:block" />

            <Reveal delay={0.1} className="lg:col-span-7">
              <div className="inline-flex items-center gap-3 font-sans text-[11px] font-bold uppercase tracking-[0.28em] text-accent-hover">
                <span className="h-[1px] w-8 bg-accent" aria-hidden="true" />
                <span>Founder&apos;s Note</span>
              </div>
              <h2 className="mt-4 font-serif text-3xl font-medium tracking-tight text-ink-dark sm:text-4xl lg:text-5xl">
                From the{' '}
                <span className="relative inline-block italic text-accent-hover">
                  Founder&apos;s Desk
                  <span
                    aria-hidden="true"
                    className="absolute -bottom-1 left-0 right-0 h-[2px] bg-gradient-to-r from-accent via-accent-hover to-transparent"
                  />
                </span>
              </h2>
              <div className="mt-6 h-[1px] w-12 bg-accent/60" aria-hidden="true" />

              <div className="mt-8 space-y-5 font-sans text-base font-light leading-[1.9] text-muted-dark">
                {founder.story.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* 3. Operating Philosophy (3D Glowing Cards) */}
      <section className="grain-overlay relative border-y border-white/[0.06] bg-canvas/75 py-20 backdrop-blur-[2px] sm:py-28">
        <Container className="relative z-10">
          <Reveal>
            <SectionHeading
              eyebrow="Philosophy"
              title="How We Think"
              description="The founding principles behind every brand decision at KGT Ventures."
            />
          </Reveal>

          <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
            {founder.pillars.map((item, idx) => (
              <Philosophy3DCard key={item.title} item={item} index={idx} />
            ))}
          </div>
        </Container>
      </section>

      {/* 4. Interactive 3D Journey Milestones */}
      <section className="bg-ivory py-20 text-ink-dark sm:py-28">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="Timeline"
              title="Milestones"
              description="Select any chapter to explore how KGT Ventures is taking shape."
              tone="light"
            />
          </Reveal>

          <div className="mt-14 grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
            {/* Interactive Milestone Selector */}
            <div className="space-y-3 lg:col-span-5">
              {founder.milestones.map((step, index) => {
                const isActive = index === activeMilestone;
                return (
                  <button
                    key={step.label}
                    type="button"
                    onClick={() => setActiveMilestone(index)}
                    aria-pressed={isActive}
                    className={`group flex w-full items-center justify-between rounded-brand border px-5 py-4 text-left transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                      isActive
                        ? 'border-accent bg-canvas text-ink shadow-[0_14px_35px_rgba(15,15,16,0.22)]'
                        : 'border-black/10 bg-white/80 text-ink-dark hover:border-accent/60'
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <span
                        className={`font-sans text-xs font-bold tracking-[0.2em] ${
                          isActive ? 'text-accent' : 'text-accent-hover'
                        }`}
                      >
                        0{index + 1}
                      </span>
                      <span className="font-serif text-lg font-medium">{step.label}</span>
                    </div>
                    <ArrowRight
                      className={`h-4 w-4 transition-transform duration-300 ${
                        isActive
                          ? 'translate-x-0 text-accent'
                          : '-translate-x-1 text-muted-dark opacity-0 group-hover:translate-x-0 group-hover:opacity-100'
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                );
              })}
            </div>

            {/* Active 3D Tilting Milestone Stage */}
            <div className="lg:col-span-7" style={{ perspective: '1100px' }}>
              <motion.div
                onMouseMove={handleStageMove}
                onMouseLeave={() =>
                  setStageTilt({ rx: 0, ry: 0, mx: 50, my: 50, hovered: false })
                }
                animate={
                  shouldReduceMotion
                    ? undefined
                    : { rotateX: stageTilt.rx, rotateY: stageTilt.ry }
                }
                transition={{ type: 'spring', stiffness: 220, damping: 22 }}
                style={{ transformStyle: 'preserve-3d' }}
                className="relative overflow-hidden rounded-brand border border-accent/45 bg-canvas p-8 text-ink shadow-[0_26px_70px_rgba(15,15,16,0.28),0_0_40px_rgba(212,175,55,0.12)] sm:p-11"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-accent/80 to-transparent"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 transition-opacity duration-300"
                  style={{
                    opacity: stageTilt.hovered ? 1 : 0.3,
                    background: `radial-gradient(280px circle at ${stageTilt.mx}% ${stageTilt.my}%, rgba(212, 175, 55, 0.16), transparent 72%)`,
                  }}
                />

                <div className="relative z-10" style={{ transform: 'translateZ(24px)' }}>
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={founder.milestones[activeMilestone].label}
                      initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -10 }}
                      transition={{ duration: 0.25 }}
                    >
                      <span className="font-sans text-[11px] font-bold uppercase tracking-[0.26em] text-accent">
                        Chapter 0{activeMilestone + 1} / 0{founder.milestones.length}
                      </span>
                      <h3 className="mt-4 font-serif text-3xl font-medium text-ink">
                        {founder.milestones[activeMilestone].label}
                      </h3>
                      <div className="my-5 h-[1px] w-12 bg-accent/55" aria-hidden="true" />
                      <p className="font-sans text-base font-light leading-[1.85] text-ink/80">
                        {founder.milestones[activeMilestone].description}
                      </p>
                    </motion.div>
                  </AnimatePresence>

                  <div className="mt-9 flex flex-wrap items-center gap-4 border-t border-white/[0.08] pt-6">
                    <Button variant="primary" to="/contact">
                      Partner With Us
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Button>
                    <Button variant="secondary" to="/brands">
                      Explore Ventures
                    </Button>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
