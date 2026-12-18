import { Link } from 'react-router';
import { ArrowUpRight } from 'lucide-react';
import VenturePicture from './VenturePicture';

const sizes = '(max-width: 699px) calc(100vw - 40px), (max-width: 1400px) 49vw, 700px';

export default function BrandCard({ brand, headingAs: Heading = 'h3' }) {
  const comingSoon = brand.status === 'coming-soon';

  return (
    <article className="venture-card" data-status={brand.status} data-venture={brand.id}>
      <Link className="venture-link" to={brand.href}>
        <div className={`venture-image venture-image--${brand.id}`} data-image-reveal>
          <VenturePicture brand={brand} sizes={sizes} />
        </div>
        <div className="venture-content">
          <p className="eyebrow">{comingSoon ? 'In development' : brand.category}</p>
          <Heading>{brand.name}</Heading>
          <p className="venture-description">{brand.description}</p>
          <span className="venture-arrow" aria-hidden="true"><ArrowUpRight size={21} /></span>
        </div>
      </Link>
    </article>
  );
}
