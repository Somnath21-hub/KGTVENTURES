import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

/**
 * Renders a single subsidiary venture card driven by an entry in src/data/brands.js.
 * When `brand.logo` is provided, the logo artwork covers the entire card full-bleed
 * with a crisp dark gradient scrim for badge and text legibility.
 */
export default function BrandCard({ brand, headingAs: HeadingTag = 'h3' }) {
  const shouldReduceMotion = useReducedMotion();
  const isLive = brand.status === 'live';
  const hasCoverLogo = Boolean(brand.logo);
  const monogram = brand.name ? brand.name.charAt(0).toUpperCase() : '?';

  return (
    <motion.div
      whileHover={shouldReduceMotion ? undefined : { y: -6 }}
      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      className="h-full"
    >
      <Link
        to={brand.href}
        aria-label={`${brand.name} — ${brand.category} (${
          isLive ? 'Visit venture' : 'Coming Soon, notify me'
        })`}
        className={`group relative flex h-full min-h-[380px] flex-col justify-between overflow-hidden rounded-brand p-7 backdrop-blur-xl transition-all duration-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-canvas sm:min-h-[410px] sm:p-8 ${
          isLive
            ? 'border border-white/15 bg-white/[0.03] hover:border-accent/60 hover:shadow-[0_24px_50px_rgba(0,0,0,0.55)]'
            : 'border border-dashed border-accent/35 bg-white/[0.02] hover:border-accent/70 hover:shadow-[0_24px_50px_rgba(0,0,0,0.5)]'
        }`}
      >
        {/* Full-card background artwork when brand.logo is set */}
        {hasCoverLogo && (
          <>
            <img
              src={brand.logo}
              alt={`${brand.name} logo`}
              className={`absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 ${
                brand.imagePosition || 'object-center'
              }`}
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0b0b0e] via-[#0b0b0e]/45 to-[#0b0b0e]/25"
            />
          </>
        )}

        {/* Top row: Monogram (only if no full-card logo) + Status badge */}
        <div className="relative z-10 flex items-start justify-between gap-4">
          {!hasCoverLogo ? (
            <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-brand border border-accent/30 bg-canvas">
              <span aria-hidden="true" className="font-serif text-xl font-semibold text-accent">
                {monogram}
              </span>
            </div>
          ) : (
            <span />
          )}

          {isLive ? (
            <span className="inline-flex items-center gap-2 rounded-full border border-accent/40 bg-canvas/80 px-3 py-1 font-sans text-[11px] font-medium uppercase tracking-[0.14em] text-accent backdrop-blur-md">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
              Live
            </span>
          ) : (
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-canvas/80 px-3 py-1 font-sans text-[11px] font-medium uppercase tracking-[0.14em] text-ink/90 backdrop-blur-md">
              <span
                className="status-dot-pulse h-1.5 w-1.5 rounded-full bg-accent"
                aria-hidden="true"
              />
              Coming Soon
            </span>
          )}
        </div>

        {/* Bottom brand identity + action cue */}
        <div className="relative z-10 mt-auto pt-28">
          <p className="font-sans text-[11px] font-medium uppercase tracking-[0.22em] text-accent">
            {brand.category}
          </p>
          <HeadingTag className="mt-1.5 font-serif text-2xl font-medium text-ink">
            {brand.name}
          </HeadingTag>
          <p className="mt-2 font-sans text-sm font-light leading-relaxed text-ink/80">
            {brand.description}
          </p>

          <div className="mt-6 flex items-center justify-between border-t border-white/15 pt-4 font-sans text-xs font-medium uppercase tracking-[0.2em] text-accent">
            <span>{isLive ? 'Visit' : 'Notify me'}</span>
            <ArrowRight
              className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1.5"
              aria-hidden="true"
            />
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
