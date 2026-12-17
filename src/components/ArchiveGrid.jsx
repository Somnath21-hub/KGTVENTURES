import { useCallback, useEffect, useId, useLayoutEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Expand, Pause, Play } from 'lucide-react';

const reducedMotion = '(prefers-reduced-motion: reduce)';
const imageSizes = '(max-width: 599px) 90vw, (max-width: 899px) 45vw, 30vw';
const maxCards = 3;

function getTrackSize(track, count) {
  const [first, second] = track.children;
  if (!second) return { step: track.clientWidth, visible: 1 };

  const step = second.getBoundingClientRect().left - first.getBoundingClientRect().left;
  const visible = step > 0 ? Math.min(count, Math.max(1, Math.round(track.clientWidth / step))) : 1;
  return { step, visible };
}

function wrap(index, count) {
  return ((index % count) + count) % count;
}

export default function ArchiveGrid({ items, onOpen, lightboxOpen, renderImage }) {
  const trackId = useId();
  const count = items.length;
  const buffer = count > 1 ? Math.min(count, maxCards) : 0;
  const trackRef = useRef(null);
  const settledIndex = useRef(buffer);
  const requestedIndex = useRef(null);
  const scrollTimer = useRef(null);
  const modalOpen = useRef(lightboxOpen);
  const [view, setView] = useState({ start: buffer, visible: 1 });
  const [playing, setPlaying] = useState(() => !window.matchMedia(reducedMotion).matches);

  const slides = buffer ? [...items.slice(-buffer), ...items, ...items.slice(0, buffer)] : items;

  const advance = useCallback((direction) => {
    const track = trackRef.current;
    const { step, visible } = getTrackSize(track, count);
    if (!buffer || step <= 0) return;

    let current = requestedIndex.current;
    if (current === null) {
      const position = Math.round(track.scrollLeft / step);
      current = buffer + wrap(position - buffer, count);
      if (current !== position) track.scrollTo({ left: current * step, behavior: 'instant' });
    }

    const next = Math.max(0, Math.min(count + buffer * 2 - visible, current + direction));
    if (next === current) return;

    requestedIndex.current = next;
    track.scrollTo({ left: next * step, behavior: window.matchMedia(reducedMotion).matches ? 'instant' : 'smooth' });
  }, [buffer, count]);

  useLayoutEffect(() => {
    modalOpen.current = lightboxOpen;
  }, [lightboxOpen]);

  useLayoutEffect(() => {
    const track = trackRef.current;
    function alignTrack() {
      const { step, visible } = getTrackSize(track, count);
      if (step <= 0) return;

      requestedIndex.current = null;
      track.scrollTo({ left: settledIndex.current * step, behavior: 'instant' });
      setView({ start: settledIndex.current, visible });
    }

    alignTrack();
    const observer = new ResizeObserver(alignTrack);
    observer.observe(track);
    return () => {
      observer.disconnect();
      clearTimeout(scrollTimer.current);
    };
  }, [count]);

  useEffect(() => {
    const preference = window.matchMedia(reducedMotion);
    function pauseOnPreferenceChange(event) {
      if (event.matches) setPlaying(false);
    }
    preference.addEventListener('change', pauseOnPreferenceChange);
    return () => preference.removeEventListener('change', pauseOnPreferenceChange);
  }, []);

  useEffect(() => {
    if (!playing || lightboxOpen || !buffer) return;

    const track = trackRef.current;
    const hover = window.matchMedia('(hover: hover)');
    let visible = false;
    const observer = new IntersectionObserver(([entry]) => { visible = entry.intersectionRatio >= 0.25; }, { threshold: 0.25 });
    observer.observe(track);
    const timer = window.setInterval(() => {
      if (!visible || document.hidden || track.parentElement.contains(document.activeElement)) return;
      if (hover.matches && track.matches(':hover')) return;
      advance(1);
    }, 4500);

    return () => {
      observer.disconnect();
      window.clearInterval(timer);
    };
  }, [advance, playing, lightboxOpen, buffer]);

  function handleScroll() {
    clearTimeout(scrollTimer.current);
    scrollTimer.current = setTimeout(() => {
      const track = trackRef.current;
      const { step, visible } = getTrackSize(track, count);
      if (step <= 0) return;
      let start = Math.round(track.scrollLeft / step);
      const canonical = buffer + wrap(start - buffer, count);

      // Copies at either end provide the next frame, then jump to the matching original after the scroll settles.
      if (start !== canonical && !modalOpen.current && !track.contains(document.activeElement)) {
        start = canonical;
        track.scrollTo({ left: start * step, behavior: 'instant' });
      }

      requestedIndex.current = null;
      settledIndex.current = start;
      setView((current) => current.start === start && current.visible === visible ? current : { start, visible });
    }, 120);
  }

  function move(direction) {
    setPlaying(false);
    advance(direction);
  }

  function pauseForManualScroll() {
    requestedIndex.current = null;
    setPlaying(false);
  }

  const currentLook = wrap(view.start - buffer, count) + 1;

  return (
    <div className="archive-grid-carousel">
      {buffer > 0 && (
        <div className="archive-grid-toolbar">
          <p className="archive-grid-position" aria-live={playing ? 'off' : 'polite'} aria-atomic="true">
            Look <strong>{currentLook}</strong> of {count}
          </p>
          <div className="gallery-controls archive-grid-controls" role="group" aria-label="Gallery grid controls">
            <button type="button" className="icon-button" aria-label="Scroll gallery left" aria-controls={trackId} onClick={() => move(-1)}>
              <ArrowLeft size={19} aria-hidden="true" />
            </button>
            <button type="button" className="icon-button" aria-label="Scroll gallery right" aria-controls={trackId} onClick={() => move(1)}>
              <ArrowRight size={19} aria-hidden="true" />
            </button>
            <button type="button" className="archive-grid-play" aria-label={playing ? 'Pause auto-scroll' : 'Play auto-scroll'}
              aria-controls={trackId} onClick={() => setPlaying((current) => !current)}>
              {playing ? <Pause size={16} aria-hidden="true" /> : <Play size={16} aria-hidden="true" />}
              {playing ? 'Pause' : 'Play'}
            </button>
          </div>
        </div>
      )}
      <div
        className="archive-grid-viewport"
        role="region"
        aria-label="Gallery images"
        tabIndex={0}
        onKeyDown={(event) => {
          if (event.altKey || event.ctrlKey || event.metaKey || !['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
          event.preventDefault();
          event.currentTarget.focus({ preventScroll: true });
          move(event.key === 'ArrowRight' ? 1 : -1);
        }}
      >
        <ul
          id={trackId}
          ref={trackRef}
          className="archive-grid"
          onScroll={handleScroll}
          onPointerDown={pauseForManualScroll}
          onWheel={(event) => { if (event.deltaX || event.shiftKey) pauseForManualScroll(); }}
        >
          {slides.map((item, index) => {
            const itemIndex = wrap(index - buffer, count);
            const visible = index >= view.start && index < view.start + view.visible;
            return (
              <li key={index} aria-hidden={!visible || undefined}>
                <button type="button" className="archive-tile" tabIndex={visible ? 0 : -1}
                  onClick={() => onOpen(itemIndex)} aria-label={`Enlarge ${item.title}`}>
                  <span className="archive-tile-image">{renderImage(item, imageSizes)}</span>
                  <span className="archive-tile-caption">
                    <span className="archive-tile-copy">
                      <span className="archive-tile-category">{item.category.replace(/^Fashion · /u, '')}</span>
                      <span className="archive-tile-title">{item.title}</span>
                    </span>
                    <span className="archive-tile-enlarge" aria-hidden="true"><Expand size={16} /></span>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
