import { Link, useParams } from 'react-router';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { findBrand } from '../data/brands';
import Button from '../components/Button';
import Container from '../components/Container';
import NotifyForm from '../components/NotifyForm';
import SectionHeading from '../components/SectionHeading';
import NotFound from './NotFound';

export default function BrandPage() {
  const { brandId } = useParams();
  const brand = findBrand(brandId);
  if (!brand) return <NotFound />;

  const comingSoon = brand.status === 'coming-soon';

  return (
    <>
      <section className="section page-start">
        <Container>
          <Link className="text-link back-link" to="/brands"><ArrowLeft size={17} aria-hidden="true" /> All ventures</Link>
          <div className="detail-layout">
            <div>
              <SectionHeading
                as="h1"
                eyebrow={comingSoon ? 'Coming soon' : brand.category}
                title={brand.name}
                description={brand.tagline}
              />
              <p className="section-description">{brand.description}</p>
              {brand.websiteUrl && (
                <Button href={brand.websiteUrl} target="_blank" rel="noopener noreferrer">
                  Visit {brand.name} <ArrowUpRight size={17} aria-hidden="true" />
                </Button>
              )}
              {comingSoon && (
                <div className="brand-notify">
                  <h2>Get notified at launch</h2>
                  <NotifyForm brandName={brand.name} />
                </div>
              )}
            </div>
            <div className={`detail-image venture-image--${brand.id}`}>
              <img
                src={brand.image}
                srcSet={brand.imageSrcSet}
                sizes="(max-width: 760px) calc(100vw - 40px), 45vw"
                alt={brand.imageAlt} width={brand.width} height={brand.height} fetchpriority="high"
              />
            </div>
          </div>
        </Container>
      </section>

      {brand.story?.length > 0 && (
        <section className="section section--paper">
          <Container className="reading-layout">
            <SectionHeading eyebrow="The story" title={`Behind ${brand.name}`} />
            <div className="prose">{brand.story.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div>
          </Container>
        </section>
      )}

      {brand.products?.length > 0 && (
        <section className="section section--surface">
          <Container>
            <SectionHeading title="Featured products" />
            <div className="information-grid">
              {brand.products.map(({ id, name, subtitle, price }) => (
                <article className="information-card" key={id}>
                  <h3>{name}</h3>
                  <p>{subtitle}</p>
                  {price && <p className="product-price">{price}</p>}
                </article>
              ))}
            </div>
          </Container>
        </section>
      )}
    </>
  );
}
