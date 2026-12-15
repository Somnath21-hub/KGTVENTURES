import { Helmet } from 'react-helmet-async';
import { ArrowRight } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import Container from '../components/Container';
import SectionHeading from '../components/SectionHeading';
import Button from '../components/Button';
import Reveal from '../components/Reveal';

/**
 * Dedicated Founder page matching the structure of kgtventures.in/founder:
 * Hero -> Bio (Portrait + Quick Facts + Story) -> Philosophy -> Journey Timeline.
 */
export default function Founder() {
  const { founder } = siteConfig;
  const initials = founder.name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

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

      {/* Founder Hero */}
      <section className="border-b border-white/[0.06] bg-canvas/75 pb-20 pt-32 backdrop-blur-[2px] sm:pb-28 sm:pt-40">
        <Container>
          <Reveal>
            <div className="inline-flex items-center gap-3 font-sans text-[11px] font-medium uppercase tracking-[0.28em] text-accent">
              <span className="h-[1px] w-8 bg-accent/60" aria-hidden="true" />
              <span>Leadership</span>
            </div>
            <h1 className="mt-5 font-serif text-4xl font-medium leading-[1.02] tracking-tight text-ink sm:text-6xl lg:text-7xl">
              {founder.name.split(' ')[0]}{' '}
              <span className="italic">{founder.name.split(' ').slice(1).join(' ')}</span>
            </h1>
            <p className="mt-4 font-sans text-xs uppercase tracking-[0.2em] text-muted">
              {founder.role} &middot; {founder.location}
            </p>
            <div className="mt-6 h-[1px] w-12 bg-accent" aria-hidden="true" />
          </Reveal>
        </Container>
      </section>

      {/* Founder Bio (Warm Ivory editorial section) */}
      <section className="bg-ivory py-20 text-ink-dark sm:py-28">
        <Container>
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-14">
            {/* Portrait / Monogram + Facts */}
            <Reveal className="lg:col-span-4">
              <div className="relative mx-auto max-w-[320px] lg:mx-0 lg:max-w-none">
                <div className="aspect-[3/4] overflow-hidden rounded-brand border border-black/10 bg-canvas">
                  {founder.image ? (
                    <img
                      src={founder.image}
                      alt={`${founder.name} — ${founder.role}`}
                      className="h-full w-full object-cover object-top"
                      loading="lazy"
                    />
                  ) : (
                    /* PLACEHOLDER: Replace founder.image in src/data/siteConfig.js with real portrait */
                    <div className="flex h-full w-full flex-col items-center justify-center bg-canvas p-8 text-center">
                      <span className="font-serif text-6xl font-medium tracking-wider text-accent">
                        {initials}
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

              <div className="mt-8 rounded-brand border border-black/10 bg-white/80 p-5">
                <dl className="grid grid-cols-2 gap-4">
                  <div>
                    <dt className="font-sans text-[10px] uppercase tracking-[0.2em] text-muted-dark">
                      Role
                    </dt>
                    <dd className="mt-1 font-sans text-xs font-medium text-ink-dark">
                      {founder.role}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-sans text-[10px] uppercase tracking-[0.2em] text-muted-dark">
                      Location
                    </dt>
                    <dd className="mt-1 font-sans text-xs font-medium text-ink-dark">
                      {founder.location}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-sans text-[10px] uppercase tracking-[0.2em] text-muted-dark">
                      Company
                    </dt>
                    <dd className="mt-1 font-sans text-xs font-medium text-ink-dark">
                      {founder.company}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-sans text-[10px] uppercase tracking-[0.2em] text-muted-dark">
                      Focus
                    </dt>
                    <dd className="mt-1 font-sans text-xs font-medium text-ink-dark">
                      {founder.focus}
                    </dd>
                  </div>
                </dl>
              </div>
            </Reveal>

            <div className="hidden lg:col-span-1 lg:block" />

            {/* Story & Quote */}
            <Reveal delay={0.1} className="lg:col-span-7">
              <SectionHeading eyebrow="Story" title="Building with purpose" tone="light" />
              <div className="mt-5 h-[1px] w-12 bg-accent/60" aria-hidden="true" />

              <blockquote className="mt-8 border-l-2 border-accent/50 pl-5 font-serif text-lg italic leading-relaxed text-ink-dark/80 sm:text-xl">
                &ldquo;{founder.quote}&rdquo;
              </blockquote>

              <div className="mt-8 space-y-5 font-sans text-sm font-light leading-[1.85] text-muted-dark sm:text-base">
                {founder.story.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>

              <div className="mt-9">
                <Button variant="primary" to="/contact">
                  Connect
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* Operating Philosophy */}
      <section className="grain-overlay relative border-y border-white/[0.06] bg-canvas/85 py-20 backdrop-blur-sm sm:py-28">
        <Container className="relative z-10">
          <Reveal>
            <SectionHeading
              eyebrow="Philosophy"
              title="How We Think"
              description="The founding principles behind every brand decision at KGT Ventures."
            />
          </Reveal>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {founder.pillars.map((item, idx) => (
              <Reveal key={item.title} delay={idx * 0.08}>
                <div className="glass-card h-full rounded-brand p-7 sm:p-8">
                  <span className="font-sans text-[11px] font-medium tracking-[0.2em] text-accent">
                    0{idx + 1}
                  </span>
                  <h3 className="mt-4 font-serif text-xl font-medium text-ink">{item.title}</h3>
                  <div className="my-4 h-[1px] w-8 bg-accent/35" aria-hidden="true" />
                  <p className="font-sans text-sm font-light leading-[1.8] text-muted">
                    {item.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* Founder Journey Timeline */}
      <section className="bg-ivory py-20 text-ink-dark sm:py-28">
        <Container>
          <Reveal>
            <SectionHeading eyebrow="Timeline" title="Milestones" tone="light" />
          </Reveal>

          <div className="relative mt-12 sm:mt-16">
            <div
              aria-hidden="true"
              className="absolute bottom-0 left-3 top-0 w-[1px] bg-accent/25 md:left-6"
            />
            {founder.milestones.map((step, index) => (
              <Reveal key={step.label} delay={index * 0.06}>
                <div className="group relative flex gap-6 border-b border-black/[0.06] py-7 pl-10 md:gap-10 md:py-8 md:pl-16">
                  <span
                    aria-hidden="true"
                    className="absolute left-[7px] top-9 h-3 w-3 rounded-full border border-accent/50 bg-ivory transition-colors duration-300 group-hover:bg-accent/30 md:left-[19px]"
                  />
                  <span className="shrink-0 font-sans text-xs font-medium tracking-[0.2em] text-accent-hover">
                    0{index + 1}
                  </span>
                  <div>
                    <h3 className="font-serif text-lg font-medium text-ink-dark transition-colors duration-300 group-hover:text-accent-hover sm:text-xl">
                      {step.label}
                    </h3>
                    <p className="mt-2 max-w-xl font-sans text-sm font-light leading-relaxed text-muted-dark">
                      {step.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
