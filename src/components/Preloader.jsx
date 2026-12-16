import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { siteConfig } from '../data/siteConfig';

/**
 * 3-stage cinematic GSAP Preloader:
 * 1. Business philosophy line ("Igniting the Art of Tradition & Craft")
 * 2. "Kunal Gupta Technologies" expanding & converging into a golden circle
 * 3. Inside the circle, presents "KGT" with small "VENTURES" underneath before revealing the page
 */
export default function Preloader({ onComplete }) {
  const overlayRef = useRef(null);
  const completedRef = useRef(false);

  const finish = () => {
    if (completedRef.current) return;
    completedRef.current = true;
    document.body.style.overflow = '';
    onComplete?.();
  };

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || !overlayRef.current) {
      finish();
      return undefined;
    }

    document.body.style.overflow = 'hidden';

    // Safety fallback so background/throttled tabs never remain stuck on the loader
    const safetyTimer = window.setTimeout(finish, 4600);

    const ctx = gsap.context(() => {
      const circleRadius = 74;
      const circumference = 2 * Math.PI * circleRadius;

      gsap.set('.preloader-circle-stroke', {
        strokeDasharray: circumference,
        strokeDashoffset: circumference,
      });

      const tl = gsap.timeline({
        onComplete: finish,
      });

      // Stage 1: Business philosophy comment
      tl.fromTo(
        '.preloader-quote',
        { y: 18, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.65, ease: 'power3.out' }
      )
        .to('.preloader-quote', {
          y: -12,
          opacity: 0,
          duration: 0.45,
          delay: 0.55,
          ease: 'power2.in',
        })

        // Stage 2: "Kunal Gupta Technologies" -> converges into golden circle
        .fromTo(
          '.preloader-company',
          { y: 16, opacity: 0, letterSpacing: '0.32em' },
          { y: 0, opacity: 1, letterSpacing: '0.24em', duration: 0.6, ease: 'power3.out' }
        )
        .to(
          '.preloader-company',
          {
            scale: 0.85,
            opacity: 0,
            duration: 0.45,
            delay: 0.4,
            ease: 'power2.inOut',
          }
        )
        .to(
          '.preloader-circle-stroke',
          {
            strokeDashoffset: 0,
            duration: 0.7,
            ease: 'power2.inOut',
          },
          '-=0.35'
        )

        // Stage 3: Present "KGT" + small "VENTURES" inside the circle
        .fromTo(
          '.preloader-kgt',
          { y: 10, opacity: 0, scale: 0.92 },
          { y: 0, opacity: 1, scale: 1, duration: 0.5, ease: 'power3.out' },
          '-=0.25'
        )
        .fromTo(
          '.preloader-ventures',
          { y: 6, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.4, ease: 'power2.out' },
          '-=0.3'
        )

        // Curtain fade/lift out to reveal Hero
        .to(overlayRef.current, {
          opacity: 0,
          duration: 0.55,
          delay: 0.45,
          ease: 'power2.inOut',
        });
    }, overlayRef);

    return () => {
      window.clearTimeout(safetyTimer);
      document.body.style.overflow = '';
      ctx.revert();
    };
  }, []);

  const handleSkip = () => {
    if (!overlayRef.current) {
      finish();
      return;
    }
    gsap.killTweensOf(overlayRef.current);
    gsap.to(overlayRef.current, {
      opacity: 0,
      duration: 0.25,
      ease: 'power2.out',
      onComplete: finish,
    });
  };

  return (
    <div
      ref={overlayRef}
      role="status"
      aria-label="Loading KGT Ventures"
      className="fixed inset-0 z-[100] flex items-center justify-center bg-canvas px-6"
    >
      {/* Subtle architectural hairline backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.06)_0%,transparent_55%)]"
      />

      <div className="relative flex h-64 w-full max-w-xl items-center justify-center text-center">
        {/* Stage 1: Business statement */}
        <p className="preloader-quote absolute font-serif text-xl italic tracking-wide text-ink/90 opacity-0 sm:text-2xl md:text-3xl">
          &ldquo;Igniting the art of tradition and craft.&rdquo;
        </p>

        {/* Stage 2: Full company name */}
        <p className="preloader-company absolute font-sans text-xs font-medium uppercase tracking-[0.26em] text-accent opacity-0 sm:text-sm">
          Kunal Gupta Technologies
        </p>

        {/* Stage 3: Golden circle forming KGT Ventures official logo */}
        <div className="relative flex h-56 w-56 items-center justify-center">
          <svg
            viewBox="0 0 160 160"
            className="absolute inset-0 h-full w-full -rotate-90"
            aria-hidden="true"
          >
            <circle
              cx="80"
              cy="80"
              r="74"
              fill="none"
              stroke="rgba(212, 175, 55, 0.14)"
              strokeWidth="1"
            />
            <circle
              cx="80"
              cy="80"
              r="74"
              fill="none"
              stroke="#d4af37"
              strokeWidth="1.25"
              strokeLinecap="round"
              className="preloader-circle-stroke"
            />
          </svg>

          <div className="relative flex flex-col items-center justify-center px-6">
            <span
              aria-hidden="true"
              className="preloader-kgt pointer-events-none absolute h-28 w-28 rounded-full bg-[radial-gradient(circle,rgba(212,175,55,0.28)_0%,transparent_70%)] opacity-0 blur-md"
            />
            <img
              src={siteConfig.logo}
              alt={siteConfig.name}
              className="preloader-kgt relative h-24 w-auto object-contain opacity-0 drop-shadow-[0_0_14px_rgba(212,175,55,0.4)] sm:h-28"
            />
            <span className="preloader-ventures mt-2.5 font-sans text-[9px] font-bold uppercase tracking-[0.36em] text-accent opacity-0">
              Ventures
            </span>
          </div>
        </div>
      </div>

      <button
        type="button"
        onClick={handleSkip}
        className="absolute bottom-8 right-8 font-sans text-[10px] font-medium uppercase tracking-[0.26em] text-muted transition-colors hover:text-accent"
      >
        Skip
      </button>
    </div>
  );
}
