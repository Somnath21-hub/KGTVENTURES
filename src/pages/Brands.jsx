import { Helmet } from 'react-helmet-async';
import { brands } from '../data/brands';
import { siteConfig } from '../data/siteConfig';
import Container from '../components/Container';
import SectionHeading from '../components/SectionHeading';
import BrandGrid from '../components/BrandGrid';
import Reveal from '../components/Reveal';

/**
 * Ventures directory page listing all subsidiary brands from src/data/brands.js.
 */
export default function Brands() {
  const pageTitle = `Our Ventures | ${siteConfig.name}`;
  const pageDescription =
    'Explore consumer brands built under KGT Ventures — including Uphaarly and upcoming Indian consumer ventures.';

  return (
    <>
      <Helmet>
        <title>{pageTitle}</title>
        <meta name="description" content={pageDescription} />
        <meta property="og:title" content={pageTitle} />
        <meta property="og:description" content={pageDescription} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={`${siteConfig.siteUrl}/brands`} />
        <meta name="twitter:card" content="summary" />
        <meta name="twitter:title" content={pageTitle} />
        <meta name="twitter:description" content={pageDescription} />
      </Helmet>

      <section className="bg-canvas/75 pb-24 pt-32 backdrop-blur-[2px] sm:pb-32 sm:pt-40">
        <Container>
          <Reveal>
            <SectionHeading
              as="h1"
              eyebrow="Portfolio"
              title="Our Ventures"
              description="Each venture under KGT Ventures is built with a distinct identity, deep product focus, and long-term commitment to Indian consumers."
            />
          </Reveal>

          <div className="mt-14">
            <BrandGrid brands={brands} headingAs="h2" />
          </div>

          <Reveal delay={0.1}>
            <p className="mt-12 font-sans text-xs uppercase tracking-[0.22em] text-muted">
              More ventures coming soon.
            </p>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
