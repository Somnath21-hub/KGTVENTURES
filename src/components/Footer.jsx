import { Link } from 'react-router-dom';
import { ArrowUpRight, Instagram, Linkedin, Twitter } from 'lucide-react';
import { brands } from '../data/brands';
import { siteConfig } from '../data/siteConfig';
import Container from './Container';

const SOCIAL_ICONS = {
  linkedin: Linkedin,
  instagram: Instagram,
  twitter: Twitter,
};

/**
 * Dark-luxury site footer matching kgtventures.in, driven by siteConfig.js and brands.js.
 */
export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-white/[0.06] bg-canvas">
      <Container>
        <div className="grid grid-cols-1 gap-12 py-16 md:grid-cols-12 md:py-24">
          {/* Brand summary */}
          <div className="md:col-span-5">
            <Link
              to="/"
              aria-label={`${siteConfig.name} home`}
              className="group inline-flex items-center gap-4"
            >
              <div className="relative flex items-center justify-center">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-2 rounded-full bg-[radial-gradient(circle,rgba(212,175,55,0.24)_0%,transparent_70%)] blur-sm"
                />
                <img
                  src={siteConfig.logo}
                  alt={siteConfig.name}
                  className="relative h-16 w-auto object-contain drop-shadow-[0_0_12px_rgba(212,175,55,0.35)] sm:h-20"
                  loading="lazy"
                />
              </div>
              <div className="flex flex-col leading-none">
                <span className="font-serif text-xl font-bold tracking-[0.18em] text-ink">
                  KGT
                </span>
                <span className="mt-1.5 font-sans text-[9px] font-bold uppercase tracking-[0.34em] text-accent">
                  Ventures
                </span>
              </div>
            </Link>
            <p className="mt-6 max-w-sm font-sans text-sm font-light leading-[1.8] text-muted">
              {siteConfig.description}
            </p>
            <p className="mt-4">
              <a
                href={`mailto:${siteConfig.contact.email}`}
                className="link-hover font-sans text-sm font-light text-accent transition-colors duration-300 hover:text-ink"
              >
                {siteConfig.contact.email}
              </a>
            </p>
            <div className="mt-7 flex items-center gap-3">
              {siteConfig.socialLinks.map((social) => {
                const Icon = SOCIAL_ICONS[social.icon];
                return (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${siteConfig.name} on ${social.name}`}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-brand border border-white/[0.08] text-muted transition-all duration-300 hover:border-accent/50 hover:text-accent"
                  >
                    {Icon && <Icon className="h-4 w-4" aria-hidden="true" />}
                  </a>
                );
              })}
            </div>
          </div>

          {/* Company links */}
          <div className="md:col-span-3 md:col-start-7">
            <h2 className="font-sans text-[11px] font-medium uppercase tracking-[0.28em] text-accent/80">
              Company
            </h2>
            <ul className="mt-6 space-y-3.5 text-sm">
              {siteConfig.footerLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.to}
                    className="font-sans font-light text-muted transition-colors duration-300 hover:text-ink"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Data-driven ventures */}
          <div className="md:col-span-3">
            <h2 className="font-sans text-[11px] font-medium uppercase tracking-[0.28em] text-accent/80">
              Our Ventures
            </h2>
            <ul className="mt-6 space-y-3.5 text-sm">
              {brands.map((brand) => (
                <li key={brand.id}>
                  <Link
                    to={brand.href}
                    className="group flex items-center justify-between font-sans font-light text-muted transition-colors duration-300 hover:text-ink"
                  >
                    <span>{brand.name}</span>
                    <ArrowUpRight
                      className="h-3.5 w-3.5 text-accent/70 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                      aria-hidden="true"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 border-t border-white/[0.06] py-6 font-sans text-xs font-light text-muted sm:flex-row">
          <p>{siteConfig.copyright}</p>
          <p>{siteConfig.legalName}</p>
        </div>
      </Container>
    </footer>
  );
}
