import { useEffect, useId, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Expand, Grid2X2, Images, Pause, Play } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import ArchiveGrid from './ArchiveGrid';
import Container from './Container';
import Dialog from './Dialog';
import SectionHeading from './SectionHeading';

const { galleryItems } = siteConfig;

function renderImage(item, sizes) {
  return (
    <img
      src={item.image}
      srcSet={`${item.thumbnail} 360w, ${item.preview} 480w, ${item.image} 760w`}
      sizes={sizes}
      alt={item.description}
      width={760}
      height={950}
      loading="lazy"
      decoding="async"
    />
  );
}

export default function GallerySection() {
  const titleId = useId();
  const frameRef = useRef(null);
  const [mode, setMode] = useState('showcase');
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [lightbox, setLightbox] = useState(null);
  const count = galleryItems.length;

  function move(step) {
    setPlaying(false);
    setIndex((current) => (current + count + step) % count);
  }

  function moveLightbox(step) {
    setLightbox((current) => (current + count + step) % count);
  }

  useEffect(() => {
    if (!playing || mode !== 'showcase' || lightbox !== null || count < 2) return;
    let inView = false;
    const observer = new IntersectionObserver(([entry]) => { inView = entry.isIntersecting; });
    observer.observe(frameRef.current);
    const timer = window.setInterval(() => {
      if (inView && !document.hidden) setIndex((current) => (current + 1) % count);
    }, 5000);
    return () => {
      observer.disconnect();
      window.clearInterval(timer);
    };
  }, [playing, mode, lightbox, count]);

  if (!count) return null;

  const activeItem = galleryItems[index];
  const lightboxItem = lightbox === null ? null : galleryItems[lightbox];

  return (
    <section id="gallery" className="section archive-section">
      <Container>
        <div className="section-top" data-reveal>
          <SectionHeading eyebrow="The Kavvi lookbook" title="The visual archive" description="Indian silk, organza and brocade from the Kavvi lookbook." />
          <div className="segmented" role="group" aria-label="Gallery layout">
            <button type="button" aria-pressed={mode === 'showcase'} onClick={() => setMode('showcase')}>
              <Images size={17} aria-hidden="true" /> Showcase
            </button>
            <button type="button" aria-pressed={mode === 'grid'} onClick={() => { setMode('grid'); setPlaying(false); }}>
              <Grid2X2 size={17} aria-hidden="true" /> Grid
            </button>
          </div>
        </div>

        {mode === 'showcase' ? (
          <div
            className="archive-showcase"
            ref={frameRef}
            onFocus={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget)) setPlaying(false);
            }}
            onMouseEnter={() => setPlaying(false)}
          >
            <button type="button" className="archive-image" onClick={() => { setPlaying(false); setLightbox(index); }}
              aria-label={`Enlarge ${activeItem.title}`}>
              {renderImage(activeItem, '(max-width: 639px) 264px, (max-width: 859px) 42vw, 368px')}
              <span className="archive-expand" aria-hidden="true"><Expand size={18} /></span>
            </button>
            <div className="archive-copy">
              <div aria-live={playing ? 'off' : 'polite'} aria-atomic="true">
                <div className="archive-caption" key={activeItem.id}>
                  <p className="eyebrow">{activeItem.category}</p>
                  <h3>{activeItem.title}</h3>
                  <p>{activeItem.description}</p>
                </div>
              </div>
              <div className="gallery-controls" role="group" aria-label="Showcase controls">
                <button type="button" className="icon-button" aria-label="Previous image" onClick={() => move(-1)}><ArrowLeft size={19} aria-hidden="true" /></button>
                <button type="button" className="icon-button" aria-label="Next image" onClick={() => move(1)}><ArrowRight size={19} aria-hidden="true" /></button>
                <button type="button" className="icon-button" aria-label={playing ? 'Pause slideshow' : 'Play slideshow'} onClick={() => setPlaying(!playing)}>
                  {playing ? <Pause size={18} aria-hidden="true" /> : <Play size={18} aria-hidden="true" />}
                </button>
                <span className="gallery-count">{index + 1} / {count}</span>
              </div>
            </div>
          </div>
        ) : (
          <ArchiveGrid items={galleryItems} onOpen={setLightbox} lightboxOpen={lightbox !== null} renderImage={renderImage} />
        )}

        {lightboxItem && (
          <Dialog labelledBy={titleId} className="lightbox" onClose={() => setLightbox(null)}
            onKeyDown={(event) => {
              if (event.key === 'ArrowLeft') moveLightbox(-1);
              if (event.key === 'ArrowRight') moveLightbox(1);
            }}>
            <img src={lightboxItem.image} width={760} height={950} alt={lightboxItem.description} />
            <div className="lightbox-copy">
              <h3 id={titleId} aria-live="polite">{lightboxItem.title}</h3>
              <div className="gallery-controls">
                <button type="button" className="icon-button" aria-label="Previous enlarged image" onClick={() => moveLightbox(-1)}><ArrowLeft size={19} aria-hidden="true" /></button>
                <button type="button" className="icon-button" aria-label="Next enlarged image" onClick={() => moveLightbox(1)}><ArrowRight size={19} aria-hidden="true" /></button>
              </div>
            </div>
          </Dialog>
        )}
      </Container>
    </section>
  );
}
