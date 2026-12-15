import { Link, useParams } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { brands } from '../data/brands';
import { siteConfig } from '../data/siteConfig';
import Container from '../components/Container';
import NotifyForm from '../components/NotifyForm';
import Button from '../components/Button';
import Reveal from '../components/Reveal';
import NotFound from './NotFound';

/**
 * Reusable venture detail template that renders either a Coming Soon layout
 * or a full Live Brand layout (hero, story, products grid) based on `brand.status`.
 */
export default function BrandPage() {
  const { brandId } = useParams();
  const normalizedId = brandId === 'upharly' ? 'uphaarly' : brandId;
  const brand = brands.find((item) => item.id === normalizedId);

  if (!brand) {
    return <NotFound />;
  }

  const isLive = brand.status === 'live';
  const monogram = brand.name.charAt(0).toUpperCase();
  const pageTitle = `${brand.name} — ${isLive ? brand.category : 'Coming Soon'} | ${siteConfig.name}`;
  const pageDescription = `${brand.name}: ${brand.tagline} ${brand.description}`;

  // Fallback placeholders when a brand is switched to "live" without custom story/products yet
  const storyParagraphs = brand.story || [
    `/* PLACEHOLDER */ ${brand.name} is part of the ${siteConfig.name} family of Indian consumer brands.`,
    '/* PLACEHOLDER */ Add a `story` array to this brand in src/data/brands.js to share the brand origin and craft philosophy here.',
  ];

  const products = brand.products || [
    {
      id: 'sample-1',
      name: 'Signature Offering 01',
      subtitle: 'PLACEHOLDER — Add products array in src/data/brands.js',
    },
    {
      id: 'sample-2',
      name: 'Signature Offering 02',
      subtitle: 'PLACEHOLDER — Add products array in src/data/brands.js',
    },
    {
      id: 'sample-3',
      name: 'Signature Offering 03',
      subtitle: 'PLACEHOLDER — Add products array in src/data/brands.js',
    },
  ];

  return (
    <>
      <Helmet>
        <title>{pageTitle}</title>
        <meta name="description" content={pageDescription} />
        <meta property="og:title" content={pageTitle} />
        <meta property="og:description" content={pageDescription} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={`${siteConfig.siteUrl}${brand.href}`} />
        <meta name="twitter:card" content="summary" />
        <meta name="twitter:title" content={pageTitle} />
        <meta name="twitter:description" content={pageDescription} />
      </Helmet>

      {!isLive ? (
        /* Coming-soon layout */
        <section className="bg-canvas/75 pb-24 pt-32 backdrop-blur-[2px] sm:pb-32 sm:pt-40">
          <Container>
            <div className="mx-auto max-w-2xl">
              <Reveal>
                <Link
                  to="/"
                  className="inline-flex items-center gap-2 font-sans text-xs uppercase tracking-[0.2em] text-muted transition-colors hover:text-accent"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  Back to KGT Ventures
                </Link>

                <div className="mt-10 flex items-center gap-4">
                  <div
                    className={`flex items-center justify-center overflow-hidden rounded-brand border border-accent/35 bg-card ${
                      brand.logo ? 'h-20 w-28' : 'h-14 w-14'
                    }`}
                  >
                    {brand.logo ? (
                      <img
                        src={brand.logo}
                        alt={`${brand.name} logo`}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <span
                        aria-hidden="true"
                        className="font-serif text-2xl font-semibold text-accent"
                      >
                        {monogram}
                      </span>
                    )}
                  </div>

                  <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1 font-sans text-[11px] font-medium uppercase tracking-[0.16em] text-muted">
                    <span
                      className="status-dot-pulse h-1.5 w-1.5 rounded-full bg-accent"
                      aria-hidden="true"
                    />
                    Coming Soon
                  </span>
                </div>

                <p className="mt-8 font-sans text-[11px] font-medium uppercase tracking-[0.25em] text-accent">
                  {brand.category}
                </p>
                <h1 className="mt-3 font-serif text-4xl font-medium tracking-tight text-ink sm:text-5xl lg:text-6xl">
                  {brand.name}
                </h1>
                <p className="mt-5 font-sans text-lg font-light leading-relaxed text-ink/90">
                  {brand.tagline}
                </p>
                <p className="mt-3 font-sans text-base font-light leading-relaxed text-muted">
                  {brand.description}
                </p>

                <div className="glass-card mt-10 rounded-brand p-7 sm:p-9">
                  <h2 className="font-serif text-2xl font-medium text-ink">
                    Get notified at launch
                  </h2>
                  <p className="mt-2 font-sans text-sm font-light text-muted">
                    Join the early list for {brand.name} and be the first to hear when we open our
                    doors.
                  </p>
                  <div className="mt-6">
                    <NotifyForm brandName={brand.name} buttonLabel="Notify Me" />
                  </div>
                </div>
              </Reveal>
            </div>
          </Container>
        </section>
      ) : (
        /* Full layout for live brands */
        <>
          <section className="border-b border-white/[0.06] bg-canvas/75 pb-20 pt-32 backdrop-blur-[2px] sm:pb-28 sm:pt-40">
            <Container>
              <Reveal>
                <Link
                  to="/"
                  className="inline-flex items-center gap-2 font-sans text-xs uppercase tracking-[0.2em] text-muted transition-colors hover:text-accent"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  Back to KGT Ventures
                </Link>

                <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
                  <div className="lg:col-span-8">
                    <div className="flex items-center gap-3">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-accent/35 bg-accent/10 px-3 py-1 font-sans text-[11px] font-medium uppercase tracking-[0.16em] text-accent">
                        <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
                        Live Venture
                      </span>
                      <span className="font-sans text-[11px] font-medium uppercase tracking-[0.2em] text-muted">
                        {brand.category}
                      </span>
                    </div>

                    <h1 className="mt-5 font-serif text-4xl font-medium tracking-tight text-ink sm:text-5xl lg:text-6xl">
                      {brand.name}
                    </h1>
                    <p className="mt-4 max-w-2xl font-sans text-lg font-light leading-relaxed text-muted">
                      {brand.tagline} {brand.description}
                    </p>
                  </div>

                  {brand.websiteUrl && (
                    <div className="lg:col-span-4 lg:flex lg:justify-end">
                      <Button
                        href={brand.websiteUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        variant="primary"
                      >
                        Visit {brand.name}
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </Button>
                    </div>
                  )}
                </div>
              </Reveal>
            </Container>
          </section>

          <section className="bg-ivory py-20 text-ink-dark sm:py-24">
            <Container>
              <Reveal>
                <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
                  <div className="lg:col-span-4">
                    <p className="font-sans text-[11px] font-medium uppercase tracking-[0.25em] text-accent-hover">
                      The Story
                    </p>
                    <h2 className="mt-3 font-serif text-3xl font-medium text-ink-dark">
                      Why {brand.name}
                    </h2>
                  </div>
                  <div className="space-y-4 lg:col-span-8">
                    {storyParagraphs.map((paragraph, idx) => (
                      <p
                        key={idx}
                        className="font-sans text-base font-light leading-[1.85] text-muted-dark"
                      >
                        {paragraph}
                      </p>
                    ))}
                  </div>
                </div>
              </Reveal>
            </Container>
          </section>

          <section className="bg-canvas/85 py-20 backdrop-blur-sm sm:py-24">
            <Container>
              <Reveal>
                <p className="font-sans text-[11px] font-medium uppercase tracking-[0.25em] text-accent">
                  Collection
                </p>
                <h2 className="mt-3 font-serif text-3xl font-medium text-ink">
                  Featured Products
                </h2>
              </Reveal>

              <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                {products.map((product, index) => (
                  <Reveal key={product.id} delay={index * 0.05}>
                    <article className="glass-card flex h-full flex-col justify-between rounded-brand p-6">
                      <div>
                        <div className="aspect-[4/3] w-full rounded-brand border border-white/10 bg-surface" />
                        <h3 className="mt-5 font-serif text-xl font-medium text-ink">
                          {product.name}
                        </h3>
                        <p className="mt-2 font-sans text-sm font-light text-muted">
                          {product.subtitle}
                        </p>
                      </div>
                      {product.price && (
                        <p className="mt-4 font-sans text-sm font-medium text-accent">
                          {product.price}
                        </p>
                      )}
                    </article>
                  </Reveal>
                ))}
              </div>
            </Container>
          </section>
        </>
      )}
    </>
  );
}
