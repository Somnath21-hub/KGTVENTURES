import { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import Reveal from './Reveal';

/**
 * Compact interactive numbered coupon card designed for horizontal 4-column
 * alignment, framing each cleaned 4:3 coupon visual inside a gold-bordered shell.
 */
export default function CouponCard({ coupon, index }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    if (navigator.clipboard && coupon.code) {
      navigator.clipboard.writeText(coupon.code).catch(() => {});
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <Reveal delay={index * 0.06}>
      <article className="group relative flex flex-col overflow-hidden rounded-brand border border-accent/25 bg-gradient-to-b from-white/[0.06] via-[#151518]/90 to-[#0e0e11]/95 p-2.5 shadow-[0_20px_50px_rgba(0,0,0,0.6),0_0_36px_rgba(212,175,55,0.08)] backdrop-blur-xl transition-all duration-500 hover:-translate-y-1 hover:border-accent/65 hover:shadow-[0_26px_65px_rgba(0,0,0,0.75),0_0_48px_rgba(212,175,55,0.2)] sm:p-3">
        {/* Top specular hairline */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-accent/70 to-transparent"
        />

        {/* Compact numbered header */}
        <div className="mb-2.5 flex items-center justify-between gap-2 px-0.5">
          <div className="flex min-w-0 items-center gap-2">
            <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-[5px] border border-accent/45 bg-accent/15 font-sans text-[10px] font-bold tracking-[0.12em] text-accent">
              {coupon.num}
            </span>
            <span className="truncate font-sans text-[10px] font-semibold uppercase tracking-[0.14em] text-ink/80">
              {coupon.category}
            </span>
          </div>

          <button
            type="button"
            onClick={handleCopy}
            aria-label={`Copy coupon code ${coupon.code}`}
            className={`inline-flex shrink-0 items-center gap-1 rounded-[5px] border px-2 py-0.5 font-sans text-[10px] font-semibold uppercase tracking-[0.12em] transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
              copied
                ? 'border-accent bg-accent text-ink-dark'
                : 'border-white/15 bg-white/[0.04] text-accent hover:border-accent/60 hover:bg-accent/10'
            }`}
          >
            {copied ? (
              <>
                <Check className="h-2.5 w-2.5" aria-hidden="true" />
                Copied
              </>
            ) : (
              <>
                <Copy className="h-2.5 w-2.5" aria-hidden="true" />
                {coupon.code}
              </>
            )}
          </button>
        </div>

        {/* Framed 4:3 coupon graphic */}
        <button
          type="button"
          onClick={handleCopy}
          title={`Click to copy code ${coupon.code}`}
          className="relative block w-full overflow-hidden rounded-[6px] border border-white/[0.08] bg-[#0d0d10] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
        >
          <img
            src={coupon.image}
            alt={`Coupon ${coupon.num}: ${coupon.title} — Use code ${coupon.code}`}
            loading="lazy"
            className="aspect-[4/3] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03] motion-reduce:transform-none"
          />
        </button>
      </article>
    </Reveal>
  );
}
