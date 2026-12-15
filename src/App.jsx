import { lazy, Suspense, useEffect, useState } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { MotionConfig } from 'framer-motion';
import { siteConfig } from './data/siteConfig';
import Header from './components/Header';
import Footer from './components/Footer';
import Preloader from './components/Preloader';
import HolidayOfferPopup from './components/HolidayOfferPopup';

const ThreeBackground = lazy(() => import('./components/ThreeBackground'));
const Home = lazy(() => import('./pages/Home'));
const Brands = lazy(() => import('./pages/Brands'));
const BrandPage = lazy(() => import('./pages/BrandPage'));
const About = lazy(() => import('./pages/About'));
const Founder = lazy(() => import('./pages/Founder'));
const Contact = lazy(() => import('./pages/Contact'));
const NotFound = lazy(() => import('./pages/NotFound'));

/**
 * Resets scroll position on route change unless navigating to a hash anchor.
 */
function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash]);

  return null;
}

function PageLoader() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center bg-transparent px-5 pt-24">
      <p className="font-sans text-xs uppercase tracking-[0.25em] text-muted">Loading...</p>
    </div>
  );
}

export default function App() {
  const [preloaderDone, setPreloaderDone] = useState(false);
  const [offerDismissed, setOfferDismissed] = useState(false);
  const { pathname } = useLocation();

  return (
    <MotionConfig reducedMotion="user">
      <Helmet>
        <html lang="en" />
        <meta name="theme-color" content={siteConfig.themeColor} />
      </Helmet>

      <ScrollManager />

      {!preloaderDone && <Preloader onComplete={() => setPreloaderDone(true)} />}

      <HolidayOfferPopup
        visible={preloaderDone && !offerDismissed && pathname === '/'}
        onClose={() => setOfferDismissed(true)}
      />

      <div className="relative flex min-h-screen flex-col bg-canvas text-ink">
        {/* Interactive Three.js + GSAP 3D canvas (lazy-loaded to protect initial FCP/LCP) */}
        <Suspense fallback={null}>
          <ThreeBackground />
        </Suspense>

        {/* Skip link for keyboard navigation */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-brand focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-ink-dark"
        >
          Skip to main content
        </a>

        <Header />

        <main id="main-content" className="relative z-10 flex-1">
          <Suspense fallback={<PageLoader />}>
            <Routes>
              <Route path="/" element={<Home ready={preloaderDone} />} />
              <Route path="/brands" element={<Brands />} />
              <Route path="/brands/:brandId" element={<BrandPage />} />
              <Route path="/about" element={<About />} />
              <Route path="/founder" element={<Founder />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </main>

        <Footer />
      </div>
    </MotionConfig>
  );
}
