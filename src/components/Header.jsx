import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router';
import { ArrowUpRight } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import Container from './Container';

export default function Header() {
  const [open, setOpen] = useState(false);
  const toggle = useRef(null);
  const location = useLocation();
  const { navLinks } = siteConfig;

  useEffect(() => setOpen(false), [location]);

  function handleEscape(event) {
    if (event.key === 'Escape' && open) {
      setOpen(false);
      toggle.current?.focus();
    }
  }

  return (
    <header className="site-header" onKeyDown={handleEscape}>
      <Container className="header-inner">
        <Link to="/" className="wordmark" aria-label="KGT Ventures home">
          <img src="/kgt-wordmark.webp" alt="" width={186} height={98} />
        </Link>
        <button
          ref={toggle}
          className="icon-button menu-toggle"
          type="button"
          aria-controls="primary-nav"
          aria-expanded={open}
          aria-label={open ? 'Close navigation' : 'Open navigation'}
          onClick={() => setOpen((current) => !current)}
        >
          <span className="menu-glyph" aria-hidden="true"><span /><span /></span>
        </button>
        <nav id="primary-nav" aria-label="Primary" className="primary-nav" data-open={open}>
          <div className="primary-links">
            {navLinks.slice(0, -1).map(({ label, to }) => (
              <NavLink key={to} to={to} end={to === '/'}>{label}</NavLink>
            ))}
          </div>
          <NavLink className="header-contact" to="/contact">
            Get in touch <ArrowUpRight size={15} aria-hidden="true" />
          </NavLink>
        </nav>
      </Container>
    </header>
  );
}
