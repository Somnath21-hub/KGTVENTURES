import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  Expand,
  Grid2x2,
  Image as ImageIcon,
  Layers,
  Pause,
  Play,
  X,
} from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import Container from './Container';
import SectionHeading from './SectionHeading';
import Reveal from './Reveal';

/**
 * Computes shortest circular offset from activeIndex so coverflow wraps cleanly.
 */
function getCircularOffset(index, activeIndex, total) {
  let diff = index - activeIndex;
  if (diff > total / 2) diff -= total;
  if (diff < -total / 2) diff += total;
  return diff;
}

/**
 * Data-driven animated Gallery & Inventory section rendered from siteConfig.galleryItems.
 * Features an interactive 3D Coverflow Showcase (auto-play + manual controls),
 * a Grid View toggle, and a keyboard-navigable Lightbox modal.
 */
export default function GallerySection() {
  const items = siteConfig.galleryItems || [];
  const total = items.length;

  const [viewMode, setViewMode] = useState('showcase'); // 'showcase' | 'grid'
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isHovered, setIsHovered] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const shouldReduceMotion = useReducedMotion();

  const goNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % total);
  }, [total]);

  const goPrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  // Auto-advance animated showcase unless paused, hovered, in grid view, or reduced-motion
  useEffect(() => {
    if (
      total <= 1 ||
      viewMode !== 'showcase' ||
      !isPlaying ||
      isHovered ||
      lightboxIndex !== null ||
      shouldReduceMotion
    ) {
      return undefined;
    }

    const timer = window.setInterval(goNext, 4000);
    return () => window.clearInterval(timer);
  }, [total, viewMode, isPlaying, isHovered, lightboxIndex, shouldReduceMotion, goNext]);

  // Lightbox keyboard navigation
  useEffect(() => {
    if (lightboxIndex === null) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') setLightboxIndex((prev) => (prev + 1) % total);
      if (e.key === 'ArrowLeft') setLightboxIndex((prev) => (prev - 1 + total) % total);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex, total]);

  if (total === 0) return null;

  const activeItem = items[activeIndex];
  const lightboxItem = lightboxIndex !== null ? items[lightboxIndex] : null;

  return (
    <section
      id="gallery"
      className="grain-overlay relative overflow-hidden border-b border-white/[0.06] bg-canvas/80 py-24 backdrop-blur-[2px] sm:py-32"
    >
      <Container className="relative z-10">
        {/* Header + View Mode Switcher */}
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading
              eyebrow="Gallery & Inventory"
              title="Visual Archive"
              description="An animated showcase of our lookbooks, signature textiles, and curated inventory."
            />

            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-white/[0.03] px-4 py-2 font-sans text-[10px] font-semibold uppercase tracking-[0.2em] text-accent">
                <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                {total} Pieces
              </span>

              <div
                role="group"
                aria-label="Gallery view mode"
                className="inline-flex rounded-brand border border-white/10 bg-white/[0.03] p-1"
              >
                <button
                  type="button"
                  onClick={() => setViewMode('showcase')}
                  className={`inline-flex items-center gap-1.5 rounded-[6px] px-3.5 py-1.5 font-sans text-[10px] font-bold uppercase tracking-[0.18em] transition-colors ${
                    viewMode === 'showcase'
                      ? 'bg-accent text-ink-dark'
                      : 'text-muted hover:text-ink'
                  }`}
                >
                  <ImageIcon className="h-3 w-3" aria-hidden="true" />
                  Showcase
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('grid')}
                  className={`inline-flex items-center gap-1.5 rounded-[6px] px-3.5 py-1.5 font-sans text-[10px] font-bold uppercase tracking-[0.18em] transition-colors ${
                    viewMode === 'grid'
                      ? 'bg-accent text-ink-dark'
                      : 'text-muted hover:text-ink'
                  }`}
                >
                  <Grid2x2 className="h-3 w-3" aria-hidden="true" />
                  Grid
                </button>
              </div>
            </div>
          </div>
        </Reveal>

        <AnimatePresence mode="wait">
          {viewMode === 'showcase' ? (
            <motion.div
              key="showcase"
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -12 }}
              transition={{ duration: 0.35 }}
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
              className="mt-14"
            >
              {/* 3D Animated Coverflow Stage */}
              <div
                className="relative mx-auto flex h-[430px] max-w-5xl items-center justify-center sm:h-[520px]"
                style={{ perspective: '1400px' }}
              >
                {items.map((item, index) => {
                  const offset = getCircularOffset(index, activeIndex, total);
                  const absOffset = Math.abs(offset);
                  const isCenter = offset === 0;
                  const isVisible = absOffset <= 1 || total <= 3;

                  if (!isVisible) return null;

                  const translateX = offset * 58; // percentage of card width
                  const scale = isCenter ? 1 : 0.8;
                  const rotateY = shouldReduceMotion ? 0 : offset * -24;
                  const opacity = isCenter ? 1 : 0.48;
                  const zIndex = isCenter ? 30 : 20 - absOffset;

                  return (
                    <motion.div
                      key={item.id}
                      initial={false}
                      animate={{
                        x: `${translateX}%`,
                        scale,
                        rotateY,
                        opacity,
                      }}
                      transition={
                        shouldReduceMotion
                          ? { duration: 0.15 }
                          : { type: 'spring', stiffness: 210, damping: 26 }
                      }
                      style={{
                        zIndex,
                        transformStyle: 'preserve-3d',
                      }}
                      className="absolute w-[260px] sm:w-[330px]"
                    >
                      <button
                        type="button"
                        onClick={() =>
                          isCenter ? setLightboxIndex(index) : setActiveIndex(index)
                        }
                        aria-label={
                          isCenter
                            ? `Open full preview of ${item.title}`
                            : `Focus ${item.title}`
                        }
                        className={`group relative block w-full overflow-hidden rounded-brand border bg-card text-left transition-shadow duration-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                          isCenter
                            ? 'border-accent/60 shadow-[0_32px_80px_rgba(0,0,0,0.75)]'
                            : 'border-white/15 shadow-[0_18px_40px_rgba(0,0,0,0.5)] hover:border-accent/40'
                        }`}
                      >
                        <div className="aspect-[4/5] w-full overflow-hidden">
                          <img
                            src={item.image}
                            alt={item.title}
                            className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                            loading="lazy"
                          />
                          <div
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-canvas/85 via-transparent to-transparent"
                          />
                        </div>

                        {isCenter && (
                          <span className="absolute right-3.5 top-3.5 inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-canvas/80 px-3 py-1 font-sans text-[10px] font-medium uppercase tracking-[0.18em] text-ink backdrop-blur-md transition-colors group-hover:border-accent group-hover:text-accent">
                            <Expand className="h-3 w-3" aria-hidden="true" />
                            Inspect
                          </span>
                        )}

                        <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
                          <p className="font-sans text-[9px] font-semibold uppercase tracking-[0.22em] text-accent">
                            {item.edition}
                          </p>
                          <p className="mt-1 font-serif text-base font-medium text-ink sm:text-lg">
                            {item.title}
                          </p>
                        </div>
                      </button>
                    </motion.div>
                  );
                })}

                {/* Prev / Next arrows */}
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label="Previous gallery item"
                  className="absolute left-0 top-1/2 z-40 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-canvas/85 text-ink backdrop-blur-md transition-colors hover:border-accent hover:text-accent sm:left-4"
                >
                  <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  aria-label="Next gallery item"
                  className="absolute right-0 top-1/2 z-40 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-canvas/85 text-ink backdrop-blur-md transition-colors hover:border-accent hover:text-accent sm:right-4"
                >
                  <ChevronRight className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              {/* Active Piece Caption + Controls + Thumbnails */}
              <div className="mx-auto mt-8 max-w-3xl">
                <div className="glass-card rounded-brand p-6 sm:p-8">
                  <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={activeItem.id}
                        initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
                        transition={{ duration: 0.25 }}
                        className="flex-1"
                      >
                        <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.22em] text-accent">
                          {activeItem.category}
                        </p>
                        <h3 className="mt-1.5 font-serif text-2xl font-medium text-ink">
                          {activeItem.title}
                        </h3>
                        <p className="mt-2 font-sans text-sm font-light leading-relaxed text-muted">
                          {activeItem.description}
                        </p>
                      </motion.div>
                    </AnimatePresence>

                    <div className="flex shrink-0 items-center gap-2.5">
                      <button
                        type="button"
                        onClick={() => setIsPlaying((prev) => !prev)}
                        aria-label={isPlaying ? 'Pause gallery slideshow' : 'Play gallery slideshow'}
                        className="inline-flex items-center gap-1.5 rounded-brand border border-white/15 bg-white/[0.03] px-3.5 py-2 font-sans text-[10px] font-bold uppercase tracking-[0.18em] text-ink transition-colors hover:border-accent hover:text-accent"
                      >
                        {isPlaying ? (
                          <>
                            <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                            Pause
                          </>
                        ) : (
                          <>
                            <Play className="h-3.5 w-3.5" aria-hidden="true" />
                            Play
                          </>
                        )}
                      </button>
                    </div>
                  </div>

                  {/* Thumbnail strip */}
                  <div className="mt-6 flex items-center gap-3 overflow-x-auto border-t border-white/[0.08] pt-5">
                    {items.map((thumb, idx) => {
                      const active = idx === activeIndex;
                      return (
                        <button
                          key={thumb.id}
                          type="button"
                          onClick={() => setActiveIndex(idx)}
                          aria-label={`Select ${thumb.title}`}
                          className={`group relative h-16 w-14 shrink-0 overflow-hidden rounded-[6px] border transition-all duration-300 ${
                            active
                              ? 'scale-105 border-accent ring-1 ring-accent/50'
                              : 'border-white/15 opacity-55 hover:opacity-90'
                          }`}
                        >
                          <img
                            src={thumb.image}
                            alt=""
                            className="h-full w-full object-cover object-top"
                            loading="lazy"
                          />
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </motion.div>
          ) : (
            /* Grid View */
            <motion.div
              key="grid"
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -12 }}
              transition={{ duration: 0.35 }}
              className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
            >
              {items.map((item, idx) => (
                <motion.div
                  key={item.id}
                  initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, delay: idx * 0.07 }}
                  whileHover={shouldReduceMotion ? undefined : { y: -6 }}
                >
                  <button
                    type="button"
                    onClick={() => setLightboxIndex(idx)}
                    aria-label={`Inspect ${item.title}`}
                    className="group glass-card flex h-full w-full flex-col overflow-hidden rounded-brand text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                  >
                    <div className="relative aspect-[4/5] w-full overflow-hidden">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                        loading="lazy"
                      />
                      <span className="absolute right-3 top-3 inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-canvas/80 text-ink backdrop-blur-md transition-colors group-hover:border-accent group-hover:text-accent">
                        <Expand className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                    </div>
                    <div className="flex flex-1 flex-col p-5">
                      <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.2em] text-accent">
                        {item.edition}
                      </p>
                      <h3 className="mt-1.5 font-serif text-lg font-medium text-ink">
                        {item.title}
                      </h3>
                      <p className="mt-2 font-sans text-xs font-light leading-relaxed text-muted">
                        {item.description}
                      </p>
                    </div>
                  </button>
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </Container>

      {/* Lightbox modal for inspecting full gallery images */}
      <AnimatePresence>
        {lightboxItem && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={lightboxItem.title}
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxIndex(null)}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[92vh] w-full max-w-2xl overflow-hidden rounded-brand border border-accent/40 bg-card shadow-[0_32px_90px_rgba(0,0,0,0.85)]"
            >
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Close image preview"
                className="absolute right-4 top-4 z-20 inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-canvas/85 text-ink transition-colors hover:border-accent hover:text-accent"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>

              {total > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() => setLightboxIndex((prev) => (prev - 1 + total) % total)}
                    aria-label="Previous image"
                    className="absolute left-4 top-1/2 z-20 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-canvas/85 text-ink transition-colors hover:border-accent hover:text-accent"
                  >
                    <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setLightboxIndex((prev) => (prev + 1) % total)}
                    aria-label="Next image"
                    className="absolute right-4 top-1/2 z-20 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-canvas/85 text-ink transition-colors hover:border-accent hover:text-accent"
                  >
                    <ChevronRight className="h-5 w-5" aria-hidden="true" />
                  </button>
                </>
              )}

              <div className="max-h-[72vh] overflow-hidden bg-canvas">
                <img
                  src={lightboxItem.image}
                  alt={lightboxItem.title}
                  className="mx-auto max-h-[72vh] w-full object-contain"
                />
              </div>

              <div className="border-t border-white/[0.08] p-5 sm:p-6">
                <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.22em] text-accent">
                  {lightboxItem.category}
                </p>
                <h3 className="mt-1 font-serif text-xl font-medium text-ink">
                  {lightboxItem.title}
                </h3>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
