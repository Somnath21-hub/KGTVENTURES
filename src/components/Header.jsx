import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router';
import { ArrowUpRight, ChevronDown } from 'lucide-react';
import { brands } from '../data/brands';
import { siteConfig } from '../data/siteConfig';
import Container from './Container';

export default function Header() {
  const [open, setOpen] = useState(false);
  const [venturesOpen, setVenturesOpen] = useState(false);
  const header = useRef(null);
  const toggle = useRef(null);
  const ventureToggle = useRef(null);
  const location = useLocation();

  useEffect(() => {
    setOpen(false);
    setVenturesOpen(false);
  }, [location]);

  useEffect(() => {
    if (!open && !venturesOpen) return;
    function dismissOutside(event) {
      if (!header.current?.contains(event.target)) {
        setOpen(false);
        setVenturesOpen(false);
      }
    }
    document.addEventListener('pointerdown', dismissOutside);
    return () => document.removeEventListener('pointerdown', dismissOutside);
  }, [open, venturesOpen]);

  function handleEscape(event) {
    if (event.key !== 'Escape') return;
    if (venturesOpen) {
      setVenturesOpen(false);
      ventureToggle.current?.focus();
    } else if (open) {
      setOpen(false);
      toggle.current?.focus();
    }
  }

  const inVentures = location.pathname === '/brands' || location.pathname.startsWith('/brands/');
  const inVision = location.pathname === '/about' && location.hash === '#vision';

  return (
    <header ref={header} className="site-header corporate-header" onKeyDown={handleEscape}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
          setOpen(false);
          setVenturesOpen(false);
        }
      }}>
      <Container className="header-inner">
        <Link to="/" className="wordmark header-brand" aria-label={`${siteConfig.name} home`}>
          <img src="/favicon.png" alt="" width={64} height={64} />
          <span className="header-brand-name" aria-hidden="true">
            <span>KGT</span>
            <span>Ventures</span>
          </span>
        </Link>
        <button ref={toggle} className="icon-button menu-toggle" type="button" aria-controls="primary-nav" aria-expanded={open}
          aria-label={open ? 'Close navigation' : 'Open navigation'} onClick={() => {
            if (open) setVenturesOpen(false);
            setOpen(!open);
          }}>
          <span className="menu-glyph" aria-hidden="true"><span /><span /></span>
        </button>
        <nav id="primary-nav" aria-label="Primary" className="primary-nav" data-open={open}>
          <div className="primary-links">
            <NavLink to="/" end>Home</NavLink>
            <Link to="/about" aria-current={location.pathname === '/about' && !inVision ? 'page' : undefined}>About us</Link>
            <div className="venture-nav" onBlur={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget)) setVenturesOpen(false);
            }}>
              <button ref={ventureToggle} className="venture-nav-toggle" type="button" aria-expanded={venturesOpen}
                aria-controls="venture-nav-list" data-current={inVentures} onClick={() => setVenturesOpen(!venturesOpen)}>
                Our ventures <ChevronDown aria-hidden="true" size={15} />
              </button>
              <Link to="/brands" className="venture-nav-fallback">Our ventures</Link>
              <ul id="venture-nav-list" className="venture-nav-list" hidden={!venturesOpen}>
                <li><NavLink to="/brands" end>All ventures <ArrowUpRight size={15} aria-hidden="true" /></NavLink></li>
                {brands.map((brand) => (
                  <li key={brand.id}><NavLink to={brand.href} end>{brand.name}</NavLink></li>
                ))}
              </ul>
            </div>
            <Link to="/about#vision" aria-current={inVision ? 'location' : undefined}>Vision &amp; mission</Link>
            <NavLink to="/founder">Founder</NavLink>
          </div>
          <NavLink className="header-contact" to="/contact">
            Get in touch <ArrowUpRight size={15} aria-hidden="true" />
          </NavLink>
        </nav>
      </Container>
    </header>
  );
}
