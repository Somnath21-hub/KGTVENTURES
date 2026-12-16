import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Menu, X } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import Container from './Container';

/**
 * Official KGT Ventures hexagonal emblem + wordmark that scales down smoothly on scroll.
 */
function BrandLogo({ compact }) {
  return (
    <div
      className={`group relative flex origin-left items-center gap-3 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
        compact ? 'translate-y-0 scale-[0.76]' : 'translate-y-0.5 scale-100'
      }`}
    >
      <div className="relative flex items-center justify-center">
        {/* Subtle golden highlight aura behind logo */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -inset-1.5 rounded-full bg-[radial-gradient(circle,rgba(212,175,55,0.26)_0%,transparent_70%)] blur-sm transition-opacity duration-300 group-hover:opacity-100 opacity-80"
        />
        <img
          src={siteConfig.logo}
          alt={siteConfig.name}
          className="relative h-12 w-auto object-contain drop-shadow-[0_0_10px_rgba(212,175,55,0.38)] sm:h-16 md:h-[72px]"
        />
      </div>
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
 * Fixed top navbar with scroll-shrinking header and a clean, scrollable
 * mobile dropdown list attached directly beneath the bar.
 */
export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const headerRef = useRef(null);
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

  // Close on Escape or click outside header
  useEffect(() => {
    if (!mobileOpen) return undefined;

    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    const onPointerDown = (e) => {
      if (headerRef.current && !headerRef.current.contains(e.target)) {
        setMobileOpen(false);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('pointerdown', onPointerDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('pointerdown', onPointerDown);
    };
  }, [mobileOpen]);

  return (
    <header
      ref={headerRef}
      className={`fixed left-0 right-0 top-0 z-50 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
        mobileOpen
          ? 'border-b border-accent/25 bg-[#0f0f11] shadow-[0_20px_50px_rgba(0,0,0,0.75)]'
          : scrolled
          ? 'border-b border-accent/20 bg-canvas/95 shadow-[0_12px_36px_rgba(0,0,0,0.45)] backdrop-blur-xl'
          : 'border-b border-white/[0.06] bg-gradient-to-b from-canvas/85 via-canvas/45 to-transparent backdrop-blur-[4px]'
      }`}
    >
      <Container>
        <div
          className={`flex items-center justify-between gap-4 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
            scrolled ? 'h-16' : 'h-20 sm:h-24 md:h-28'
          }`}
        >
          {/* Left: KGT Ventures logo */}
          <Link
            to="/"
            className="flex items-center transition-opacity duration-300 hover:opacity-90"
            aria-label={`${siteConfig.name} home`}
          >
            <BrandLogo compact={scrolled} />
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

          {/* Mobile hamburger toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className={`inline-flex items-center justify-center rounded-brand border text-ink transition-all duration-300 lg:hidden ${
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

      {/* Clean Mobile Dropdown List (attached directly below header; never locks page scroll) */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-menu"
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, height: 0 }}
            animate={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, height: 'auto' }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-white/[0.08] bg-[#0f0f11] lg:hidden"
          >
            <div className="max-h-[calc(100dvh-5rem)] overflow-y-auto overscroll-contain">
              <Container className="py-5">
                <nav aria-label="Mobile" className="flex flex-col gap-1.5">
                  {siteConfig.navLinks.map((item) => (
                    <NavLink
                      key={item.to}
                      to={item.to}
                      end={item.to === '/'}
                      onClick={() => setMobileOpen(false)}
                      className={({ isActive }) =>
                        `group flex items-center justify-between rounded-brand border-l-2 px-4 py-3.5 font-sans text-sm font-bold uppercase tracking-[0.2em] transition-all duration-200 ${
                          isActive
                            ? 'border-accent bg-accent/15 text-accent'
                            : 'border-transparent text-ink/85 hover:border-accent hover:bg-white/[0.05] hover:pl-5 hover:text-accent'
                        }`
                      }
                    >
                      <span>{item.label}</span>
                      <ArrowRight
                        className="h-4 w-4 text-accent/70 opacity-70 transition-all duration-200 group-hover:translate-x-1 group-hover:text-accent group-hover:opacity-100"
                        aria-hidden="true"
                      />
                    </NavLink>
                  ))}

                  <div className="mt-4 border-t border-white/[0.08] pt-4">
                    <Link
                      to="/contact"
                      onClick={() => setMobileOpen(false)}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-brand bg-accent px-6 py-3.5 font-sans text-xs font-bold uppercase tracking-[0.22em] text-ink-dark transition-all duration-200 hover:bg-accent-hover"
                    >
                      Partner With Us
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </nav>
              </Container>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
