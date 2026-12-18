import { Suspense, useCallback, useEffect, useRef, useState } from 'react';
import { Route, Routes, useLocation, useNavigationType } from 'react-router';
import Header from './components/Header';
import Footer from './components/Footer';
import PageMeta from './components/PageMeta';
import Preloader from './components/Preloader';
import useSmoothScroll from './motion/useSmoothScroll';
import { pageRoutes } from './routes';

function RouteContent({ loading, smoothScroll }) {
  const { pathname, hash } = useLocation();
  const navigationType = useNavigationType();
  const previousPath = useRef(pathname);
  useEffect(() => {
    if (loading) return;
    const pathChanged = previousPath.current !== pathname;
    previousPath.current = pathname;
    const scroller = smoothScroll.current;
    if (pathChanged && scroller && !document.querySelector('dialog[open]')) {
      scroller.stop();
      scroller.start();
    }
    if (hash) {
      let id;
      try {
        id = decodeURIComponent(hash.slice(1));
      } catch {
        return;
      }
      const target = document.getElementById(id);
      if (target) {
        if (scroller && !pathChanged && navigationType !== 'POP') scroller.scrollTo(target, { duration: 0.7 });
        else target.scrollIntoView();
        target.focus({ preventScroll: true });
      }
    } else if (pathChanged && navigationType !== 'POP') {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
      const main = document.getElementById('main-content');
      main?.focus({ preventScroll: true });
      if (window.matchMedia('(prefers-reduced-motion: no-preference)').matches) {
        const transition = main?.animate([
          { opacity: 0.86, transform: 'translateY(5px)' },
          { opacity: 1, transform: 'translateY(0)' },
        ], { duration: 220, easing: 'ease-out' });
        return () => transition?.cancel();
      }
    }
  }, [loading, pathname, hash, navigationType, smoothScroll]);

  return (
    <Routes>
      {pageRoutes.map(({ path, Component, caseSensitive }) => (
        <Route key={path} path={path} caseSensitive={caseSensitive} element={<Component />} />
      ))}
    </Routes>
  );
}

export default function App() {
  const [loading, setLoading] = useState(true);
  const finishLoading = useCallback(() => setLoading(false), []);
  const smoothScroll = useSmoothScroll(!loading);

  return (
    <div className="site">
      <PageMeta />
      {loading && <Preloader onComplete={finishLoading} />}
      <a className="skip-link" href="#main-content">Skip to main content</a>
      <Header />
      <main id="main-content" tabIndex={-1}>
        <Suspense fallback={<div className="route-loading" role="status">Loading page…</div>}>
          <RouteContent loading={loading} smoothScroll={smoothScroll} />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}
