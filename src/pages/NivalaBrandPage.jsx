import { memo } from 'react';
import { Link } from 'react-router';
import { ArrowDown, ArrowLeft, ArrowUpRight, Droplets, Leaf, ShieldCheck } from 'lucide-react';
import Button from '../components/Button';
import Container from '../components/Container';
import SectionHeading from '../components/SectionHeading';
import StudioImage from '../components/StudioImage';
import { brandInquiryUrl, findBrand } from '../data/brands';
import { avifSources } from '../data/editorialMedia';
import '../styles/nivala.css';

const brand = findBrand('nivala-food');
const inquiryUrl = brandInquiryUrl(brand);
const productSizes = '(max-width: 599px) calc(100vw - 40px), (max-width: 1536px) 30vw, 450px';
const heroSizes = '(max-width: 899px) calc(100vw - 40px), (max-width: 1536px) 48vw, 680px';

const standards = [
  { icon: Droplets, title: 'Made with pure ghee' },
  { icon: Leaf, title: 'Natural sweeteners' },
  { icon: ShieldCheck, title: 'Zero artificial additives' },
];

export default memo(function NivalaBrandPage() {
  return (
    <div className="venture-detail nivala-page" data-venture={brand.id}>
      <section className="nivala-hero">
        <Container>
          <Link className="nivala-back-link text-link" to="/brands"><ArrowLeft size={17} aria-hidden="true" /> All KGT ventures</Link>
          <div className="nivala-hero-layout">
            <div className="nivala-hero-copy">
              <p className="eyebrow eyebrow--rule">{brand.category} · KGT Ventures</p>
              <h1 className="nivala-title">Nivala <em>Food</em></h1>
              <p className="nivala-tagline">{brand.tagline}</p>
              <p className="nivala-hero-description">{brand.portfolioDescription}</p>
              <div className="button-row nivala-actions">
                <Button to="#nivala-products">Explore our offerings <ArrowDown size={17} aria-hidden="true" /></Button>
                <Button variant="secondary" to={inquiryUrl}>Product inquiries <ArrowUpRight size={17} aria-hidden="true" /></Button>
              </div>
            </div>
            <figure className="nivala-hero-photo">
              <picture>
                <source type="image/avif" srcSet={brand.featureSrcSet} sizes={heroSizes} width={760} height={644} />
                <img src={brand.image} srcSet={brand.imageSrcSet} sizes={heroSizes} width={brand.width} height={brand.height}
                  alt={brand.imageAlt} fetchpriority="high" />
              </picture>
            </figure>
          </div>
        </Container>
      </section>

      <div className="nivala-standards">
        <Container as="ul">
          {standards.map(({ icon: Icon, title }) => (
            <li key={title}><Icon size={25} strokeWidth={1.5} aria-hidden="true" /><span>{title}</span></li>
          ))}
        </Container>
      </div>

      <section id="nivala-products" className="section section--paper nivala-products" tabIndex={-1}>
        <Container>
          <div className="section-top nivala-section-top">
            <SectionHeading eyebrow="Our offerings" title={<>The taste <em>of home.</em></>} />
            <Link className="text-link" to={inquiryUrl}>Inquire about our products <ArrowUpRight size={17} aria-hidden="true" /></Link>
          </div>
          <div className="nivala-product-grid">
            {brand.products.map((product) => (
              <article key={product.id} className="nivala-product-card">
                <picture className="nivala-product-image">
                  <source type="image/avif" srcSet={avifSources(product.imageSrcSet)} sizes={productSizes} />
                  <img src={product.image} srcSet={product.imageSrcSet} sizes={productSizes} width={760} height={950}
                    alt={product.imageAlt} loading="lazy" decoding="async" />
                </picture>
                <div className="nivala-product-copy">
                  <h3>{product.name}</h3>
                  <p>{product.subtitle}</p>
                </div>
              </article>
            ))}
          </div>
          <p className="nivala-image-note">Serving and assortment images are illustrative.</p>
        </Container>
      </section>

      <section className="section section--paper nivala-story">
        <Container className="nivala-story-layout">
          <figure className="nivala-story-photo"><StudioImage /></figure>
          <div className="nivala-story-copy">
            <SectionHeading eyebrow="From Ranchi, Jharkhand" title={<>Rooted in the <em>recipes of home.</em></>} />
            <div className="prose">
              {brand.story.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </div>
            <blockquote>{brand.philosophy}</blockquote>
          </div>
        </Container>
      </section>

      <section className="section nivala-contact">
        <Container className="nivala-contact-layout">
          <SectionHeading eyebrow="Nivala Food" title={<>Bring a taste of <em>home to the table.</em></>} />
          <Button to={inquiryUrl}>Inquire about Nivala Food <ArrowUpRight size={18} aria-hidden="true" /></Button>
        </Container>
      </section>
    </div>
  );
});
