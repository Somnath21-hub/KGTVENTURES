import { Link } from 'react-router';
import { ArrowUpRight } from 'lucide-react';

const sizes = '(max-width: 699px) calc(100vw - 40px), (max-width: 1400px) 49vw, 700px';

export default function BrandCard({ brand, headingAs: Heading = 'h3', editorial = false }) {
  const comingSoon = brand.status === 'coming-soon';
  const description = editorial ? brand.portfolioDescription ?? brand.description : brand.description;

  return (
    <article className="venture-card" data-status={brand.status}>
      <Link className="venture-link" to={brand.href}>
        <div className={`venture-image venture-image--${brand.id}`} data-image-reveal>
          <picture>
            {brand.featureSrcSet && <source type="image/avif" srcSet={brand.featureSrcSet} sizes={sizes} width={760} height={644} />}
            <img
              src={brand.image}
              srcSet={brand.imageSrcSet}
              sizes={sizes}
              width={brand.width}
              height={brand.height}
              loading="lazy"
              decoding="async"
              alt={brand.imageAlt}
            />
          </picture>
        </div>
        <div className="venture-content">
          <p className="eyebrow">{comingSoon ? 'In development' : brand.category}</p>
          <Heading>{brand.name}</Heading>
          <p className="venture-description">{description}</p>
          {editorial ? (
            <span className="venture-card-action">
              {comingSoon ? 'See launch details' : 'Explore the brand'} <ArrowUpRight size={17} aria-hidden="true" />
            </span>
          ) : <span className="venture-arrow" aria-hidden="true"><ArrowUpRight size={21} /></span>}
        </div>
      </Link>
    </article>
  );
}
