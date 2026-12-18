import { useEffect, useRef } from 'react';
import { dialogStateChange } from '../lib/dialogEvents';

export default function useSmoothScroll(enabled = true) {
  const scroll = useRef(null);

  useEffect(() => {
    if (!enabled || navigator.connection?.saveData) return;

    const preference = window.matchMedia('(prefers-reduced-motion: no-preference) and (hover: hover) and (pointer: fine)');
    let disposed = false;
    let loading = false;

    function destroy() {
      if (!scroll.current) return;
      scroll.current.destroy();
      scroll.current = null;
      document.documentElement.removeAttribute('data-scroll-orientation');
    }

    function syncDialog() {
      if (document.querySelector('dialog[open]')) scroll.current?.stop();
      else scroll.current?.start();
    }

    async function syncPreference() {
      if (!preference.matches) {
        destroy();
        return;
      }
      if (loading || scroll.current) return;

      loading = true;
      try {
        const { default: LocomotiveScroll } = await import('locomotive-scroll');
        if (disposed || !preference.matches) return;

        const instance = new LocomotiveScroll({
          autoStart: false,
          lenisOptions: {
            lerp: 0.14,
            syncTouch: false,
            prevent: (node) => node instanceof HTMLTextAreaElement,
            virtualScroll: ({ event }) => !(event.shiftKey && event.target instanceof Element &&
              event.target.closest('[data-lenis-prevent-horizontal]')),
          },
        });
        scroll.current = instance;
        requestAnimationFrame(() => {
          if (scroll.current === instance) syncDialog();
        });
      } catch {
        // Native scrolling remains available if the optional motion chunk fails to load.
      } finally {
        loading = false;
      }
    }

    preference.addEventListener('change', syncPreference);
    document.addEventListener(dialogStateChange, syncDialog);
    syncPreference();
    return () => {
      disposed = true;
      preference.removeEventListener('change', syncPreference);
      document.removeEventListener(dialogStateChange, syncDialog);
      destroy();
    };
  }, [enabled]);

  return scroll;
}
