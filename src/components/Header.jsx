import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import Container from './Container';

/**
 * Official KGT Ventures logo that scales down and tightens
 * smoothly into the compact navbar on scroll.
 */
function BrandLogo({ compact }) {
  return (
    <div
      className={`origin-left transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
        compact ? 'translate-y-0 scale-[0.72]' : 'translate-y-0.5 scale-100'
      }`}
    >
      <img
        src={siteConfig.logo}
        alt={siteConfig.name}
        className="h-14 w-auto object-contain sm:h-16 md:h-[72px]"
      />
    </div>
  );
}

/**
 * Fixed editorial header with generous proportions and larger typography at the top,
 * smoothly shrinking—along with the logo and nav text—after a small scroll.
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

  return (
    <header
      className={`fixed left-0 right-0 top-0 z-50 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
        scrolled || mobileOpen
          ? 'border-b border-accent/20 bg-canvas/90 shadow-[0_12px_36px_rgba(0,0,0,0.45)] backdrop-blur-xl'
          : 'border-b border-white/[0.06] bg-gradient-to-b from-canvas/85 via-canvas/45 to-transparent backdrop-blur-[4px]'
      }`}
    >
      <Container>
        <div
          className={`flex items-center justify-between gap-4 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
            scrolled ? 'h-16' : 'h-24 md:h-28'
          }`}
        >
          {/* Left: KGT | VENTURES wordmark (shrinks & settles closer into bar on scroll) */}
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

          {/* Mobile toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className={`relative z-50 inline-flex items-center justify-center rounded-brand border border-white/15 text-ink transition-all duration-300 hover:border-accent/60 lg:hidden ${
              scrolled ? 'h-9 w-9' : 'h-11 w-11'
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

      {/* Mobile slide-down drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-menu"
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, height: 0 }}
            animate={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, height: '100vh' }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 top-0 z-40 overflow-hidden bg-canvas/95 backdrop-blur-xl lg:hidden"
          >
            <Container className="flex h-full flex-col justify-start pb-12 pt-28">
              <nav aria-label="Mobile" className="flex flex-col space-y-6">
                {siteConfig.navLinks.map((item) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.to === '/'}
                    className={({ isActive }) =>
                      `font-serif text-3xl font-bold tracking-tight transition-colors ${
                        isActive ? 'text-accent' : 'text-ink/80 hover:text-ink'
                      }`
                    }
                  >
                    {item.label}
                  </NavLink>
                ))}
                <div className="pt-6">
                  <Link
                    to="/contact"
                    className="inline-flex w-full items-center justify-center rounded-brand bg-accent px-8 py-3.5 font-sans text-xs font-bold uppercase tracking-[0.25em] text-ink-dark transition-colors hover:bg-accent-hover sm:w-auto"
                  >
                    Partner With Us
                  </Link>
                </div>
              </nav>
            </Container>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
