import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Menu, X } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import Container from './Container';

/**
 * Official KGT Ventures logo that scales down and tightens
 * smoothly into the compact navbar on scroll.
 */
function BrandLogo({ compact }) {
  return (
    <div
      className={`flex origin-left items-center gap-3 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
        compact ? 'translate-y-0 scale-[0.76]' : 'translate-y-0.5 scale-100'
      }`}
    >
      <img
        src={siteConfig.logo}
        alt={siteConfig.name}
        className="h-12 w-auto object-contain drop-shadow-[0_0_16px_rgba(212,175,55,0.18)] sm:h-16 md:h-[72px]"
      />
      <div className="flex flex-col leading-none">
        <span className="font-serif text-base font-bold tracking-[0.18em] text-ink sm:text-lg">
          KGT
        </span>
        <span className="mt-1 font-sans text-[8px] font-bold uppercase tracking-[0.34em] text-accent sm:text-[9px]">
          Ventures
        </span>
      </div>
    </div>
  );
}

/**
 * Fixed editorial header with generous proportions and larger typography at the top,
 * smoothly shrinking—along with the logo and nav text—after a small scroll.
 * The mobile drawer renders outside <header> so backdrop-filter never traps fixed positioning.
 */
export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname, location.hash]);

  // Lock background page scroll while mobile drawer is open
  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
      return () => {
        document.body.style.overflow = '';
      };
    }
    return undefined;
  }, [mobileOpen]);

  // Close mobile menu on Escape
  useEffect(() => {
    if (!mobileOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`fixed left-0 right-0 top-0 z-50 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
          mobileOpen
            ? 'border-b border-accent/25 bg-[#0b0b0d]'
            : scrolled
            ? 'border-b border-accent/20 bg-canvas/90 shadow-[0_12px_36px_rgba(0,0,0,0.45)] backdrop-blur-xl'
            : 'border-b border-white/[0.06] bg-gradient-to-b from-canvas/85 via-canvas/45 to-transparent backdrop-blur-[4px]'
        }`}
      >
        <Container>
          <div
            className={`flex items-center justify-between gap-4 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
              scrolled && !mobileOpen ? 'h-16' : 'h-20 sm:h-24 md:h-28'
            }`}
          >
            {/* Left: KGT Ventures logo */}
            <Link
              to="/"
              className="flex items-center transition-opacity duration-300 hover:opacity-90"
              aria-label={`${siteConfig.name} home`}
            >
              <BrandLogo compact={scrolled && !mobileOpen} />
            </Link>

            {/* Desktop Navigation */}
            <nav
              aria-label="Primary"
              className={`hidden items-center transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] lg:flex ${
                scrolled ? 'gap-7' : 'gap-10'
              }`}
            >
              {siteConfig.navLinks.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    `link-hover font-sans font-bold uppercase transition-all duration-500 ${
                      scrolled
                        ? 'text-[11px] tracking-[0.2em]'
                        : 'text-[13px] tracking-[0.22em]'
                    } ${isActive ? 'is-active text-accent' : 'text-ink/85 hover:text-ink'}`
                  }
                >
                  {item.label}
                </NavLink>
              ))}

              {/* Right CTA */}
              <Link
                to="/contact"
                className={`group relative overflow-hidden rounded-brand border border-accent/50 font-sans font-bold uppercase text-accent transition-all duration-500 hover:border-accent hover:shadow-[0_0_24px_rgba(212,175,55,0.2)] ${
                  scrolled
                    ? 'px-5 py-2 text-[11px] tracking-[0.18em]'
                    : 'px-7 py-3 text-xs tracking-[0.22em]'
                }`}
              >
                <span className="relative z-10 transition-colors duration-500 group-hover:text-ink-dark">
                  Partner With Us
                </span>
                <span
                  aria-hidden="true"
                  className="absolute inset-0 origin-left scale-x-0 bg-accent transition-transform duration-500 ease-out group-hover:scale-x-100"
                />
              </Link>
            </nav>

            {/* Mobile toggle */}
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className={`relative z-50 inline-flex items-center justify-center rounded-brand border text-ink transition-all duration-300 lg:hidden ${
                mobileOpen
                  ? 'h-10 w-10 border-accent/60 bg-accent/15 text-accent'
                  : scrolled
                  ? 'h-9 w-9 border-white/15 hover:border-accent/60'
                  : 'h-11 w-11 border-white/15 hover:border-accent/60'
              }`}
            >
              {mobileOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </Container>
      </header>

      {/* Mobile full-screen drawer (sibling outside <header> to prevent fixed containment clipping) */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation"
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -12 }}
            animate={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -12 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-40 flex flex-col justify-between overflow-y-auto bg-[#0b0b0d] pb-8 pt-24 sm:pt-28 lg:hidden"
          >
            {/* Subtle ambient gold glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-16 top-16 h-72 w-72 rounded-full bg-accent/15 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -left-16 bottom-12 h-64 w-64 rounded-full bg-accent/10 blur-3xl"
            />

            <Container className="relative z-10 flex flex-1 flex-col justify-between">
              <nav aria-label="Mobile" className="mt-4 flex flex-col">
                {siteConfig.navLinks.map((item, idx) => (
                  <motion.div
                    key={item.to}
                    initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: idx * 0.05 }}
                  >
                    <NavLink
                      to={item.to}
                      end={item.to === '/'}
                      onClick={() => setMobileOpen(false)}
                      className={({ isActive }) =>
                        `group flex items-center justify-between border-b border-white/[0.08] py-4 transition-colors ${
                          isActive ? 'text-accent' : 'text-ink/85 hover:text-accent'
                        }`
                      }
                    >
                      {({ isActive }) => (
                        <>
                          <div className="flex items-baseline gap-4">
                            <span className="font-sans text-[11px] font-bold tracking-[0.22em] text-accent/70">
                              0{idx + 1}
                            </span>
                            <span className="font-serif text-2xl font-bold tracking-tight sm:text-3xl">
                              {item.label}
                            </span>
                          </div>
                          <ArrowRight
                            className={`h-4 w-4 transition-transform duration-300 ${
                              isActive
                                ? 'text-accent'
                                : 'text-muted group-hover:translate-x-1 group-hover:text-accent'
                            }`}
                            aria-hidden="true"
                          />
                        </>
                      )}
                    </NavLink>
                  </motion.div>
                ))}

                <div className="mt-8">
                  <Link
                    to="/contact"
                    onClick={() => setMobileOpen(false)}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-brand bg-accent px-6 py-4 font-sans text-xs font-bold uppercase tracking-[0.22em] text-ink-dark shadow-[0_12px_32px_rgba(212,175,55,0.25)] transition-colors hover:bg-accent-hover"
                  >
                    Partner With Us
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </nav>

              <div className="mt-10 border-t border-white/[0.08] pt-5">
                <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.24em] text-accent/80">
                  {siteConfig.tagline}
                </p>
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="mt-1.5 inline-block font-sans text-xs font-light text-muted transition-colors hover:text-ink"
                >
                  {siteConfig.contact.email}
                </a>
              </div>
            </Container>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
