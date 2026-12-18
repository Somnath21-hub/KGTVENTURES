import { Link, useParams } from 'react-router';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { findBrand } from '../data/brands';
import Button from '../components/Button';
import Container from '../components/Container';
import GallerySection from '../components/GallerySection';
import NotifyForm from '../components/NotifyForm';
import SectionHeading from '../components/SectionHeading';
import NotFound from './NotFound';

export default function BrandPage() {
  const { brandId } = useParams();
  const brand = findBrand(brandId);
  if (!brand) return <NotFound />;

  const comingSoon = brand.status === 'coming-soon';
  const inquiryUrl = `/contact?venture=${encodeURIComponent(brand.id)}&topic=${comingSoon ? 'general' : 'products'}`;
  const sizes = '(max-width: 759px) calc(100vw - 40px), (max-width: 1500px) 44vw, 650px';

  return (
    <div className="venture-detail" data-venture={brand.id}>
      <section className="section page-start venture-detail-hero">
        <Container>
          <Link className="text-link back-link" to="/brands"><ArrowLeft size={17} aria-hidden="true" /> All KGT ventures</Link>
          <div className="detail-layout">
            <div>
              <SectionHeading as="h1" eyebrow={comingSoon ? 'In development' : brand.category} title={brand.name} description={brand.tagline} />
              <p className="section-description">{brand.portfolioDescription ?? brand.description}</p>
              <div className="button-row">
                {brand.websiteUrl && (
                  <Button href={brand.websiteUrl} target="_blank" rel="noopener noreferrer">
                    Visit {brand.name} <ArrowUpRight size={17} aria-hidden="true" />
                  </Button>
                )}
                <Button variant={brand.websiteUrl ? 'secondary' : 'primary'} to={inquiryUrl}>
                  {comingSoon ? 'Inquire about the launch' : `Inquire about ${brand.name}`} <ArrowUpRight size={17} aria-hidden="true" />
                </Button>
              </div>
              {comingSoon && (
                <div className="brand-notify">
                  <h2>Get notified at launch</h2>
                  <NotifyForm brandName={brand.name} />
                </div>
              )}
            </div>
            <div className={`detail-image venture-image--${brand.id}`}>
              <picture>
                {brand.featureSrcSet && <source type="image/avif" srcSet={brand.featureSrcSet} sizes={sizes} />}
                <img src={brand.image} srcSet={brand.imageSrcSet} sizes={sizes} alt={brand.imageAlt}
                  width={brand.width} height={brand.height} fetchpriority="high" />
              </picture>
            </div>
          </div>
        </Container>
      </section>

      {brand.story?.length > 0 && (
        <section className="section section--paper">
          <Container className="reading-layout">
            <SectionHeading eyebrow="The story" title={`Behind ${brand.name}`} />
            <div className="prose">
              {brand.story.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              {brand.philosophy && <blockquote className="venture-philosophy">{brand.philosophy}</blockquote>}
            </div>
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
      {brand.archive && <GallerySection />}
    </div>
  );
}
