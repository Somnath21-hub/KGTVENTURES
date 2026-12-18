import { memo } from 'react';
import { Link } from 'react-router';
import { ArrowDown, ArrowLeft, ArrowUpRight } from 'lucide-react';
import Button from '../components/Button';
import Container from '../components/Container';
import GallerySection from '../components/GallerySection';
import SectionHeading from '../components/SectionHeading';
import { avifSources, handloomMedia } from '../data/editorialMedia';
import { brandInquiryUrl, findBrand } from '../data/brands';
import '../styles/kavvi.css';

const collectionSizes = '(max-width: 599px) calc(100vw - 40px), (max-width: 1536px) 30vw, 450px';
const storySizes = '(max-width: 899px) calc(100vw - 40px), 43vw';

const brand = findBrand('kavvi-sarees');
const inquiryUrl = brandInquiryUrl(brand);

export default memo(function KavviBrandPage() {
  return (
    <div className="venture-detail kavvi-page" data-venture={brand.id}>
      <section className="kavvi-hero">
        <picture className="kavvi-hero-media">
          <source type="image/avif" srcSet="/images/heritage-editorial-480.avif 480w, /images/heritage-editorial-720.avif 720w, /images/heritage-editorial-960.avif 960w, /images/heritage-editorial-1200.avif 1200w" sizes="(max-width: 899px) 100vw, 56vw" />
          <img src="/images/heritage-editorial-960.webp"
            srcSet="/images/heritage-editorial-480.webp 480w, /images/heritage-editorial-720.webp 720w, /images/heritage-editorial-960.webp 960w, /images/heritage-editorial-1200.webp 1200w"
            sizes="(max-width: 899px) 100vw, 56vw" width={1200} height={1000} fetchpriority="high"
            alt="A woman in a copper silk saree with a flowing drape beside carved stone architecture" />
        </picture>
        <Container className="kavvi-hero-inner">
          <Link className="kavvi-back-link text-link" to="/brands"><ArrowLeft size={17} aria-hidden="true" /> All KGT ventures</Link>
          <div className="kavvi-hero-copy">
            <p className="eyebrow eyebrow--rule">{brand.category} · KGT Ventures</p>
            <h1 className="kavvi-title">Kavvi <em>Sarees</em></h1>
            <p className="kavvi-tagline">{brand.tagline}</p>
            <p className="kavvi-hero-description">{brand.portfolioDescription}</p>
            <div className="button-row kavvi-hero-actions">
              <Button href={brand.websiteUrl} target="_blank" rel="noopener noreferrer">Shop Kavvi <ArrowUpRight size={17} aria-hidden="true" /></Button>
              <Button to="#kavvi-collections" variant="secondary">Explore collections <ArrowDown size={17} aria-hidden="true" /></Button>
            </div>
          </div>
        </Container>
      </section>

      <section id="kavvi-collections" className="section section--paper kavvi-collections" tabIndex={-1}>
        <Container>
          <div className="section-top kavvi-section-top">
            <SectionHeading eyebrow="The collections" title={<>Woven to be <em>remembered.</em></>} />
            <a className="text-link" href={brand.websiteUrl} target="_blank" rel="noopener noreferrer">Visit kavvi.in <ArrowUpRight size={17} aria-hidden="true" /></a>
          </div>
          <div className="kavvi-collection-grid">
            {brand.products.map((product) => (
              <article key={product.id} className="kavvi-collection-card">
                <div className="kavvi-collection-image">
                  <img src={product.image} srcSet={product.imageSrcSet} sizes={collectionSizes} width={760} height={950}
                    alt={product.imageAlt} loading="lazy" decoding="async" />
                </div>
                <div className="kavvi-collection-copy">
                  <h3>{product.name}</h3>
                  <p>{product.subtitle}</p>
                  {product.price && <p className="kavvi-collection-price">{product.price}</p>}
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className="section section--paper kavvi-story">
        <Container className="kavvi-story-layout">
          <figure className="kavvi-story-photo">
            <picture>
              <source type="image/avif" srcSet={avifSources(handloomMedia.srcSet)} sizes={storySizes} />
              <img src={handloomMedia.source} srcSet={handloomMedia.srcSet} sizes={storySizes}
                width={840} height={560} alt={handloomMedia.alt} loading="lazy" decoding="async" />
            </picture>
          </figure>
          <div className="kavvi-story-copy">
            <SectionHeading eyebrow="The story" title={<>Rooted in heritage.<br /><em>Made for today.</em></>} />
            <div className="prose">
              {brand.story.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </div>
            <blockquote>{brand.philosophy}</blockquote>
          </div>
        </Container>
      </section>

      <GallerySection />

      <section className="section section--paper kavvi-contact">
        <Container className="kavvi-contact-layout">
          <SectionHeading eyebrow="Kavvi Sarees" title={<>Find a drape that <em>feels like you.</em></>} />
          <div className="button-row">
            <Button href={brand.websiteUrl} target="_blank" rel="noopener noreferrer">Shop at kavvi.in <ArrowUpRight size={17} aria-hidden="true" /></Button>
            <Button variant="secondary" to={inquiryUrl}>Product inquiries <ArrowUpRight size={17} aria-hidden="true" /></Button>
          </div>
        </Container>
      </section>
    </div>
  );
});
