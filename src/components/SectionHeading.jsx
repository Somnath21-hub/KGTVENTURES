/**
 * Editorial section heading matching kgtventures.in typography (Manrope eyebrow + Playfair Display heading).
 */
export default function SectionHeading({
  eyebrow,
  title,
  description,
  as: HeadingTag = 'h2',
  align = 'left',
  tone = 'dark',
  className = '',
}) {
  const alignment = align === 'center' ? 'text-center mx-auto' : 'text-left';
  const titleColor = tone === 'light' ? 'text-ink-dark' : 'text-ink';
  const descColor = tone === 'light' ? 'text-muted-dark' : 'text-muted';
  const eyebrowColor = tone === 'light' ? 'text-accent-hover' : 'text-accent';

  return (
    <div className={`max-w-2xl ${alignment} ${className}`}>
      {eyebrow && (
        <div
          className={`mb-4 inline-flex items-center gap-3 font-sans text-[11px] font-medium uppercase tracking-[0.28em] ${eyebrowColor}`}
        >
          <span className="h-[1px] w-8 bg-accent/60" aria-hidden="true" />
          <span>{eyebrow}</span>
        </div>
      )}
      <HeadingTag
        className={`font-serif text-3xl font-medium tracking-tight sm:text-4xl lg:text-5xl ${titleColor}`}
      >
        {title}
      </HeadingTag>
      {description && (
        <p className={`mt-5 font-sans text-base font-light leading-relaxed sm:text-lg ${descColor}`}>
          {description}
        </p>
      )}
    </div>
  );
}
