import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Check, Copy, Gift, Snowflake, Sparkles, X } from 'lucide-react';

/**
 * Centered festive Christmas offer modal ("30% Off" with code KGT30).
 * Appears immediately in the center of the screen once the Preloader finishes and Hero loads.
 */
export default function HolidayOfferPopup({ visible, onClose }) {
  const [copied, setCopied] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (!visible) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose?.();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [visible, onClose]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText('KGT30');
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    }
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Christmas Special Offer — 30% Off with code KGT30"
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0 }}
          transition={{ duration: 0.3, ease: 'easeOut' }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-sm"
        >
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 20, scale: 0.92 }}
            animate={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.95 }}
            transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-[430px] overflow-hidden rounded-brand border border-accent/65 bg-gradient-to-br from-[#0e2a1e] via-[#163626] to-[#4a1219] p-7 text-center text-ink shadow-[0_30px_80px_rgba(0,0,0,0.8)] sm:p-8"
          >
            {/* Decorative festive Christmas snowflakes & winter glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full bg-accent/20 blur-2xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-10 -left-10 h-32 w-32 rounded-full bg-[#9b1c2c]/40 blur-2xl"
            />
            <Snowflake
              aria-hidden="true"
              className="pointer-events-none absolute left-5 top-5 h-6 w-6 -rotate-12 text-white/15"
            />
            <Snowflake
              aria-hidden="true"
              className="pointer-events-none absolute bottom-16 right-5 h-9 w-9 rotate-12 text-accent/15"
            />
            <Sparkles
              aria-hidden="true"
              className="pointer-events-none absolute right-14 top-12 h-4 w-4 text-accent/30"
            />

            {/* Close button */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close festive offer"
              className="absolute right-3.5 top-3.5 inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-black/25 text-ink/80 transition-colors hover:border-accent hover:text-accent"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>

            {/* Header tag */}
            <div className="relative flex justify-center">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-accent/45 bg-black/30 px-3.5 py-1 font-sans text-[10px] font-bold uppercase tracking-[0.22em] text-accent">
                <Gift className="h-3.5 w-3.5" aria-hidden="true" />
                Christmas Special
              </span>
            </div>

            {/* Catchy offer headline */}
            <div className="relative mt-5">
              <h2 className="font-serif text-3xl font-semibold leading-tight text-ink sm:text-[32px]">
                Unwrap <span className="text-accent">30% Off</span> This Christmas
              </h2>
              <p className="mt-3 font-sans text-sm font-light leading-relaxed text-ink/85">
                Celebrate the upcoming festive season with an exclusive holiday privilege across our
                upcoming launches.
              </p>
            </div>

            {/* Copyable Promo Code Box */}
            <div className="relative mt-6 flex items-center justify-between gap-3 rounded-brand border border-dashed border-accent/65 bg-black/35 px-4 py-3 text-left">
              <div>
                <span className="block font-sans text-[9px] font-medium uppercase tracking-[0.2em] text-ink/70">
                  Use Code
                </span>
                <span className="font-sans text-lg font-bold tracking-[0.22em] text-accent">
                  KGT30
                </span>
              </div>

              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1.5 rounded-brand border border-accent/50 bg-accent/15 px-3.5 py-2 font-sans text-[11px] font-bold uppercase tracking-[0.14em] text-accent transition-colors hover:bg-accent hover:text-ink-dark"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    Copy
                  </>
                )}
              </button>
            </div>

            {/* Action CTA */}
            <div className="relative mt-5">
              <Link
                to="/#notify"
                onClick={onClose}
                className="inline-flex w-full items-center justify-center rounded-brand bg-accent px-5 py-3 font-sans text-xs font-bold uppercase tracking-[0.2em] text-ink-dark transition-colors hover:bg-accent-hover"
              >
                Claim 30% Off
              </Link>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
