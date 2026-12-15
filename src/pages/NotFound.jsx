import { Helmet } from 'react-helmet-async';
import { siteConfig } from '../data/siteConfig';
import Container from '../components/Container';
import Button from '../components/Button';
import Reveal from '../components/Reveal';

/**
 * Simple, on-brand 404 page.
 */
export default function NotFound() {
  const pageTitle = `Page Not Found | ${siteConfig.name}`;

  return (
    <>
      <Helmet>
        <title>{pageTitle}</title>
        <meta name="description" content="The requested page could not be found." />
        <meta name="robots" content="noindex" />
      </Helmet>

      <section className="bg-canvas/75 pb-28 pt-36 backdrop-blur-[2px] sm:pb-36 sm:pt-44">
        <Container>
          <Reveal>
            <div className="mx-auto max-w-xl text-center">
              <p className="font-sans text-xs font-medium uppercase tracking-[0.28em] text-accent">
                404
              </p>
              <h1 className="mt-4 font-serif text-4xl font-medium tracking-tight text-ink sm:text-5xl">
                Page not found
              </h1>
              <p className="mt-4 font-sans text-base font-light leading-relaxed text-muted">
                The page you are looking for does not exist or may have moved.
              </p>
              <div className="mt-8 flex justify-center">
                <Button variant="primary" to="/">
                  Back to {siteConfig.name}
                </Button>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
