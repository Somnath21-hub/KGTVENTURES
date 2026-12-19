import { useState } from 'react';
import { Check, Copy } from 'lucide-react';

/**
 * Full-bleed numbered coupon card with edge-to-edge 4:3 offer artwork and
 * corner badges so the image fills the entire card frame without wasted space.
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
    <article className="group relative flex flex-col overflow-hidden rounded-brand border border-accent/35 bg-[#0e0e11] shadow-[0_18px_45px_rgba(0,0,0,0.6),0_0_32px_rgba(212,175,55,0.08)] transition-all duration-500 hover:-translate-y-0.5 hover:border-accent/80 hover:shadow-[0_24px_60px_rgba(0,0,0,0.75),0_0_48px_rgba(212,175,55,0.24)]">
      {/* Top specular hairline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-20 h-[1px] bg-gradient-to-r from-transparent via-accent/70 to-transparent"
      />

      {/* Corner number badge */}
      <span className="pointer-events-none absolute left-2.5 top-2.5 z-20 inline-flex h-6 min-w-6 items-center justify-center rounded-[5px] border border-accent/50 bg-[#0f0f10]/80 px-1.5 font-sans text-[10px] font-bold tracking-[0.14em] text-accent backdrop-blur-md">
        {coupon.num}
      </span>

      {/* Corner copy pill */}
      <button
        type="button"
        onClick={handleCopy}
        aria-label={`Copy coupon code ${coupon.code}`}
        className={`absolute right-2.5 top-2.5 z-20 inline-flex items-center gap-1 rounded-[5px] border px-2 py-0.5 font-sans text-[10px] font-semibold uppercase tracking-[0.12em] backdrop-blur-md transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
          copied
            ? 'border-accent bg-accent text-ink-dark'
            : 'border-white/20 bg-[#0f0f10]/80 text-accent hover:border-accent hover:bg-accent/20'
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

      {/* Edge-to-edge full-card coupon visual */}
      <button
        type="button"
        onClick={handleCopy}
        title={`Click to copy code ${coupon.code}`}
        className="relative block w-full overflow-hidden text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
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
