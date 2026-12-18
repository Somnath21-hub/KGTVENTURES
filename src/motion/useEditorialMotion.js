import { useEffect } from 'react';
import { dialogStateChange } from '../lib/dialogEvents';

export default function useEditorialMotion(ref) {
  useEffect(() => {
    const scope = ref.current;
    if (!scope || navigator.connection?.saveData) return;

    const motion = window.matchMedia('(prefers-reduced-motion: no-preference)');
    const desktop = window.matchMedia('(min-width: 900px) and (pointer: fine)');
    let cancelled = false;
    let loading = false;
    let cleanup;
    let cancelIdle;

    function start() {
      cancelIdle?.();
      cancelIdle = undefined;
      if (cancelled || loading || !motion.matches || document.querySelector('.site-preloader[open]')) return;
      loading = true;
      window.removeEventListener('scroll', start);
      import('./editorialMotion.js').then(({ setupEditorialMotion }) => {
        if (!cancelled) cleanup = setupEditorialMotion(scope);
      }).catch(() => {
        // The rendered page and controls work independently of the animation chunk.
      });
    }

    function schedule() {
      if (!desktop.matches || !motion.matches || loading || cancelIdle || document.querySelector('.site-preloader[open]')) return;
      if (typeof window.requestIdleCallback === 'function') {
        const id = window.requestIdleCallback(start, { timeout: 1800 });
        cancelIdle = () => window.cancelIdleCallback(id);
      } else {
        const id = window.setTimeout(start, 350);
        cancelIdle = () => window.clearTimeout(id);
      }
    }

    if (document.readyState === 'complete') schedule();
    else window.addEventListener('load', schedule, { once: true });
    window.addEventListener('scroll', start, { passive: true });
    motion.addEventListener('change', schedule);
    document.addEventListener(dialogStateChange, schedule);

    return () => {
      cancelled = true;
      window.removeEventListener('load', schedule);
      window.removeEventListener('scroll', start);
      motion.removeEventListener('change', schedule);
      document.removeEventListener(dialogStateChange, schedule);
      cancelIdle?.();
      cleanup?.();
    };
  }, [ref]);
}
