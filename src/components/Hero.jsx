import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ArrowDown } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import Container from './Container';
import Button from './Button';

/**
 * Editorial Hero section featuring the full-bleed showcase backdrop,
 * directional readability scrims, primary brand headline, and CTA actions.
 */
export default function Hero({ ready = true }) {
  const heroRef = useRef(null);

  useEffect(() => {
    if (!ready || !heroRef.current) return undefined;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      gsap.set('.hero-stagger', { clearProps: 'transform' });
      return undefined;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.hero-stagger',
        { y: 16 },
        {
          y: 0,
          duration: 0.6,
          stagger: 0.08,
          ease: 'power2.out',
          clearProps: 'transform',
        }
      );
    }, heroRef);

    return () => {
      ctx.revert();
    };
  }, [ready]);

  const scrollToBrands = () => {
    const el = document.getElementById('brands');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      ref={heroRef}
      className="relative z-10 flex flex-col overflow-hidden bg-canvas pb-12 pt-20 md:min-h-[95vh] md:flex-row md:items-center md:pb-28 md:pt-36"
    >
      {/* Mobile-only full-frame uncropped hero image */}
      {siteConfig.heroBgImage && (
        <div className="relative w-full overflow-hidden md:hidden">
          <img
            src={siteConfig.heroBgImage}
            alt="KGT Ventures luxury Indian sarees, gourmet dry fruits, and festive gift curation"
            className="block aspect-video w-full bg-[#140d0f] object-contain"
            loading="eager"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-[#0f0f10] to-transparent"
          />
        </div>
      )}

      {/* Desktop full-bleed Hero showcase image */}
      {siteConfig.heroBgImage && (
        <img
          src={siteConfig.heroBgImage}
          alt="KGT Ventures luxury Indian sarees, gourmet dry fruits, and festive gift curation"
          className="pointer-events-none hidden h-full w-full object-cover object-center opacity-90 md:absolute md:inset-0 md:block"
          loading="eager"
        />
      )}

      {/* Desktop directional left & vertical edge scrims */}
      <div
        aria-hidden="true"
        className="pointer-events-none hidden bg-gradient-to-r from-[#0f0f10]/85 via-[#0f0f10]/35 to-transparent md:absolute md:inset-0 md:block"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none hidden bg-gradient-to-t from-[#0f0f10] via-transparent to-[#0f0f10]/50 md:absolute md:inset-0 md:block"
      />

      <Container className="relative z-10 pt-5 md:pt-0">
        <div className="grid grid-cols-1 items-center lg:grid-cols-12">
          {/* Left: Headline & Actions */}
          <div className="lg:col-span-7">
            <div className="hero-stagger inline-flex items-center gap-3">
              <span className="h-[1px] w-10 bg-accent" aria-hidden="true" />
              <p className="font-sans text-[11px] font-medium uppercase tracking-[0.3em] text-accent">
                {siteConfig.name}
              </p>
            </div>

            <h1 className="hero-stagger mt-5 font-serif text-4xl font-medium leading-[1.08] tracking-tight text-ink sm:mt-6 sm:text-5xl lg:text-6xl xl:text-7xl">
              {siteConfig.tagline}
            </h1>

            <p className="hero-stagger mt-6 max-w-xl font-sans text-base font-light leading-[1.8] text-ink/85 sm:mt-7 sm:text-lg">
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
        </div>
      </Container>

      {/* Bottom glow hairline */}
      <div className="glow-divider absolute bottom-0 left-0 right-0" aria-hidden="true" />
    </section>
  );
}
