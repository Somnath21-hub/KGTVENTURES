import { useState } from 'react';
import { Check, Copy } from 'lucide-react';

/**
 * Interactive numbered coupon card designed to fill horizontal showcase grids
 * cleanly while framing each 4:3 offer card with a crisp gold border and copy action.
 */
export default function CouponCard({ coupon }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    if (navigator.clipboard && coupon.code) {
      navigator.clipboard.writeText(coupon.code).catch(() => {});
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-brand border border-accent/30 bg-gradient-to-b from-white/[0.06] via-[#151518]/90 to-[#0e0e11]/95 p-2 shadow-[0_20px_50px_rgba(0,0,0,0.6),0_0_36px_rgba(212,175,55,0.08)] backdrop-blur-xl transition-all duration-500 hover:-translate-y-1 hover:border-accent/70 hover:shadow-[0_26px_65px_rgba(0,0,0,0.75),0_0_48px_rgba(212,175,55,0.22)] sm:p-2.5">
      {/* Top specular hairline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-accent/70 to-transparent"
      />

      {/* Sleek numbered header */}
      <div className="mb-2 flex items-center justify-between gap-2 px-1">
        <span className="inline-flex items-center gap-2 font-sans text-[11px] font-bold tracking-[0.18em] text-accent">
          <span className="inline-flex h-6 w-6 items-center justify-center rounded-[5px] border border-accent/45 bg-accent/15 text-[10px]">
            {coupon.num}
          </span>
          <span className="uppercase text-ink/85">Offer</span>
        </span>

        <button
          type="button"
          onClick={handleCopy}
          aria-label={`Copy coupon code ${coupon.code}`}
          className={`inline-flex shrink-0 items-center gap-1.5 rounded-[5px] border px-2.5 py-1 font-sans text-[10px] font-semibold uppercase tracking-[0.14em] transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
            copied
              ? 'border-accent bg-accent text-ink-dark'
              : 'border-white/15 bg-white/[0.04] text-accent hover:border-accent/60 hover:bg-accent/10'
          }`}
        >
          {copied ? (
            <>
              <Check className="h-3 w-3" aria-hidden="true" />
              Copied
            </>
          ) : (
            <>
              <Copy className="h-3 w-3" aria-hidden="true" />
              {coupon.code}
            </>
          )}
        </button>
      </div>

      {/* Edge-to-edge 4:3 coupon visual */}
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
          className="aspect-[4/3] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02] motion-reduce:transform-none"
        />
      </button>
    </article>
  );
}
