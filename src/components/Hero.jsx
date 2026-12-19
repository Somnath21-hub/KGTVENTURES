import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ArrowDown } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import Container from './Container';
import Button from './Button';

/**
 * Full-bleed dark Hero section layered over the architectural 3D silk wave.
 * Features staggered GSAP typography on the left and a tall architectural archway
 * with open obsidian-and-gold double doors framing the Food, Fashion & Technology cards.
 */
export default function Hero({ ready = true }) {
  const heroRef = useRef(null);
  const deckRef = useRef(null);

  useEffect(() => {
    if (!ready || !heroRef.current) return undefined;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      gsap.set('.hero-stagger, .hero-float-card', {
        clearProps: 'all',
        opacity: 1,
      });
      return undefined;
    }

    const ctx = gsap.context(() => {
      gsap.from('.hero-stagger', {
        y: 22,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'all',
      });

      gsap.from('.hero-float-card', {
        y: 20,
        scale: 0.94,
        opacity: 0,
        duration: 0.85,
        stagger: 0.11,
        delay: 0.12,
        ease: 'power3.out',
        clearProps: 'all',
      });

      gsap.utils.toArray('.hero-float-card').forEach((card, index) => {
        gsap.to(card, {
          y: index % 2 === 0 ? -8 : 8,
          duration: 3.4 + index * 0.5,
          delay: 1.0,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
      });
    }, heroRef);

    // Subtle interactive 3D tilt on pointer move over desktop hero
    const deck = deckRef.current;
    let rotXTo;
    let rotYTo;
    if (deck) {
      rotXTo = gsap.quickTo(deck, 'rotationX', { duration: 0.6, ease: 'power2.out' });
      rotYTo = gsap.quickTo(deck, 'rotationY', { duration: 0.6, ease: 'power2.out' });
    }

    const handlePointerMove = (e) => {
      if (!deck || !rotXTo || !rotYTo || window.innerWidth < 768) return;
      const nx = (e.clientX / window.innerWidth - 0.5) * 2;
      const ny = (e.clientY / window.innerHeight - 0.5) * 2;
      rotYTo(nx * 6);
      rotXTo(-ny * 4.5);
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      ctx.revert();
    };
  }, [ready]);

  const scrollToBrands = () => {
    const el = document.getElementById('brands');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const showcase = siteConfig.heroShowcase || [];

  return (
    <section
      ref={heroRef}
      className="relative z-10 flex min-h-[92vh] items-center overflow-hidden bg-canvas pb-16 pt-28 sm:min-h-[95vh] sm:pb-28 sm:pt-36"
    >
      {/* Full-bleed Hero showcase image with editorial readability scrims */}
      {siteConfig.heroBgImage && (
        <img
          src={siteConfig.heroBgImage}
          alt="KGT Ventures luxury Indian sarees, gourmet dry fruits, and festive gift curation"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-55"
          loading="eager"
        />
      )}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0f0f10]/95 via-[#0f0f10]/70 to-[#0f0f10]/45"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0f0f10] via-transparent to-[#0f0f10]/75"
      />

      <Container className="relative z-10">
        <div className="grid grid-cols-1 items-center gap-10 sm:gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left: Headline & Actions */}
          <div className="lg:col-span-6">
            <div className="hero-stagger inline-flex items-center gap-3">
              <span className="h-[1px] w-10 bg-accent" aria-hidden="true" />
              <p className="font-sans text-[11px] font-medium uppercase tracking-[0.3em] text-accent">
                {siteConfig.name}
              </p>
            </div>

            <h1 className="hero-stagger mt-5 font-serif text-4xl font-medium leading-[1.08] tracking-tight text-ink sm:mt-6 sm:text-5xl lg:text-6xl xl:text-7xl">
              {siteConfig.tagline}
            </h1>

            <p className="hero-stagger mt-6 max-w-xl font-sans text-base font-light leading-[1.8] text-ink/75 sm:mt-7 sm:text-lg">
              A modern Indian brand house conceiving, building, and scaling thoughtful consumer
              brands—across food, fashion, and modern commerce.
            </p>

            <div className="hero-stagger mt-8 flex flex-wrap items-center gap-4 sm:mt-10">
              <Button variant="primary" onClick={scrollToBrands}>
                Explore Our Brands
                <ArrowDown className="h-4 w-4" aria-hidden="true" />
              </Button>
              <Button variant="secondary" to="/contact">
                Get in Touch
              </Button>
            </div>
          </div>

          {/* Right: Architectural Archway with Static Open Double Doors & Floating Sector Cards */}
          <div className="lg:col-span-6">
            <div className="relative mx-auto max-w-[540px]">
              {/* Outer stepped architectural arch frame */}
              <div className="rounded-t-[280px] border border-accent/30 bg-[#121215]/90 p-2 shadow-[0_32px_90px_rgba(0,0,0,0.75)] backdrop-blur-md sm:p-3.5">
                <div
                  className="relative min-h-[330px] overflow-hidden rounded-t-[270px] border border-accent/20 bg-[#141210] sm:min-h-[450px]"
                  style={{ perspective: '1400px' }}
                >
                  {/* Warm sunlit golden chamber glow inside the archway */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_38%,rgba(212,175,55,0.28)_0%,rgba(205,127,50,0.12)_45%,rgba(15,15,16,0.92)_85%)]"
                  />

                  {/* Recessed inner arch depth outline */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-3 bottom-0 rounded-t-[250px] border border-b-0 border-accent/15 sm:inset-4"
                  />

                  {/* Static Open Double Doors framing left & right of the archway */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 z-20 flex justify-between overflow-hidden rounded-t-[270px]"
                  >
                    {/* Left Open Door Leaf */}
                    <div
                      className="relative h-full w-7 border-r border-accent/30 bg-[#111114]/95 shadow-[8px_0_24px_rgba(0,0,0,0.6)] sm:w-12"
                      style={{
                        transform: 'perspective(1000px) rotateY(32deg)',
                        transformOrigin: 'left center',
                        backgroundImage:
                          'repeating-linear-gradient(90deg, rgba(255,255,255,0.025) 0px, rgba(255,255,255,0.025) 1px, transparent 1px, transparent 10px)',
                      }}
                    >
                      <div className="absolute inset-1.5 right-1 rounded-tl-[200px] border border-accent/25 sm:inset-2 sm:right-1.5" />
                      <div className="absolute right-1.5 top-1/2 h-10 w-0.5 -translate-y-1/2 rounded-full bg-accent/70 shadow-[0_0_10px_rgba(212,175,55,0.35)] sm:right-2 sm:h-12" />
                    </div>

                    {/* Right Open Door Leaf */}
                    <div
                      className="relative h-full w-7 border-l border-accent/30 bg-[#111114]/95 shadow-[-8px_0_24px_rgba(0,0,0,0.6)] sm:w-12"
                      style={{
                        transform: 'perspective(1000px) rotateY(-32deg)',
                        transformOrigin: 'right center',
                        backgroundImage:
                          'repeating-linear-gradient(90deg, rgba(255,255,255,0.025) 0px, rgba(255,255,255,0.025) 1px, transparent 1px, transparent 10px)',
                      }}
                    >
                      <div className="absolute inset-1.5 left-1 rounded-tr-[200px] border border-accent/25 sm:inset-2 sm:left-1.5" />
                      <div className="absolute left-1.5 top-1/2 h-10 w-0.5 -translate-y-1/2 rounded-full bg-accent/70 shadow-[0_0_10px_rgba(212,175,55,0.35)] sm:left-2 sm:h-12" />
                    </div>
                  </div>

                  {/* Inside Chamber: 3 Floating Sector Cards (Food, Fashion, Technology) */}
                  <div
                    className="relative z-10 flex min-h-[330px] items-center px-6 pb-6 pt-14 sm:min-h-[450px] sm:px-12 sm:pb-8 sm:pt-20"
                    style={{ perspective: '1200px' }}
                  >
                    <div
                      ref={deckRef}
                      style={{ transformStyle: 'preserve-3d' }}
                      className="grid w-full grid-cols-3 items-center gap-2 sm:gap-4"
                    >
                      {showcase.map((item, idx) => {
                        const offsetClasses =
                          idx === 0
                            ? 'translate-y-3 sm:translate-y-6'
                            : idx === 1
                            ? '-translate-y-2.5 sm:-translate-y-5'
                            : 'translate-y-2 sm:translate-y-4';

                        return (
                          <div key={item.label} className={`hero-float-card ${offsetClasses}`}>
                            <article className="group relative overflow-hidden rounded-brand border border-accent/30 bg-card/90 shadow-[0_20px_50px_rgba(0,0,0,0.6)] transition-colors duration-500 hover:border-accent/70">
                              <div className="aspect-[3/4] overflow-hidden">
                                <img
                                  src={item.image}
                                  alt={`${item.label} — ${item.title}`}
                                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                                  loading="eager"
                                />
                                <div
                                  aria-hidden="true"
                                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-canvas/95 via-canvas/20 to-transparent"
                                />
                              </div>

                              <div className="absolute inset-x-0 bottom-0 p-2 sm:p-3.5">
                                <p className="font-sans text-[8px] font-medium uppercase tracking-[0.18em] text-accent sm:text-[9px] sm:tracking-[0.22em]">
                                  {item.num} &middot; {item.label}
                                </p>
                                <p className="mt-0.5 font-serif text-[10px] font-medium leading-tight text-ink sm:text-xs">
                                  {item.title}
                                </p>
                              </div>
                            </article>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>

              {/* Architectural threshold line below arch */}
              <div className="glow-divider mt-1" aria-hidden="true" />
            </div>
          </div>
        </div>
      </Container>

      {/* Bottom glow hairline */}
      <div className="glow-divider absolute bottom-0 left-0 right-0" aria-hidden="true" />
    </section>
  );
}
