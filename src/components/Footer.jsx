import { Link } from 'react-router';
import { ArrowUpRight } from 'lucide-react';
import { brands } from '../data/brands';
import { siteConfig } from '../data/siteConfig';
import Container from './Container';

export default function Footer() {
  return (
    <footer className="site-footer">
      <Container>
        <div className="footer-grid">
          <div className="footer-intro">
            <Link to="/" className="wordmark" aria-label="KGT Ventures home">
              <img src="/kgt-wordmark.webp" alt="" width={186} height={98} loading="lazy" />
            </Link>
            <p>An independent Indian parent group building distinct consumer brands from Ranchi, Jharkhand.</p>
            <a className="text-link" href={`mailto:${siteConfig.contact.email}`}>
              {siteConfig.contact.email}
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </div>
          <nav aria-label="Company">
            <h2 className="eyebrow">Company</h2>
            <ul>{siteConfig.navLinks.map(({ label, to }) => <li key={to}><Link to={to}>{label}</Link></li>)}</ul>
          </nav>
          <nav aria-label="Ventures">
            <h2 className="eyebrow">Ventures</h2>
            <ul>{brands.map(({ name, href }) => <li key={href}><Link to={href}>{name}</Link></li>)}</ul>
          </nav>
        </div>
        <div className="footer-bottom">
          <p>{siteConfig.copyright}</p>
          <div>
            <Link to="/contact?topic=privacy">Privacy inquiries</Link>
            <Link to="/contact?topic=terms">Terms inquiries</Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}
