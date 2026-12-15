import { Link } from 'react-router-dom';

const VARIANT_CLASSES = {
  primary:
    'bg-accent text-ink-dark border border-accent font-semibold hover:bg-accent-hover hover:border-accent-hover',
  secondary:
    'bg-transparent text-ink border border-white/20 hover:border-accent hover:text-accent',
};

const SIZE_CLASSES = {
  sm: 'px-5 py-2.5 text-[11px] uppercase tracking-[0.2em]',
  md: 'px-7 py-3.5 text-xs uppercase tracking-[0.2em]',
};

/**
 * Luxury dark-theme button supporting solid gold primary and outlined secondary variants.
 */
export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  to,
  href,
  type = 'button',
  className = '',
  ...props
}) {
  const baseClasses =
    'inline-flex items-center justify-center gap-2.5 rounded-brand font-sans font-medium transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-canvas disabled:opacity-50 disabled:cursor-not-allowed';

  const classes = `${baseClasses} ${VARIANT_CLASSES[variant] || VARIANT_CLASSES.primary} ${
    SIZE_CLASSES[size] || SIZE_CLASSES.md
  } ${className}`;

  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {children}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {children}
      </a>
    );
  }

  return (
    <button type={type} className={classes} {...props}>
      {children}
    </button>
  );
}
