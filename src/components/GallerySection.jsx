import { memo, useId, useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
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

export default memo(function GallerySection() {
  const titleId = useId();
  const [lightbox, setLightbox] = useState(null);
  const count = galleryItems.length;

  function moveLightbox(step) {
    setLightbox((current) => (current + count + step) % count);
  }

  if (!count) return null;

  const lightboxItem = lightbox === null ? null : galleryItems[lightbox];

  return (
    <section id="gallery" className="section archive-section" tabIndex={-1}>
      <Container>
        <div className="section-top archive-heading" data-reveal>
          <SectionHeading eyebrow="The Kavvi lookbook" title={<>The visual <em>archive.</em></>} />
          <p className="section-description">Handloom silk, crimson organza and gold brocade from the Kavvi Sarees lookbook.</p>
        </div>

        <ArchiveGrid items={galleryItems} onOpen={setLightbox} lightboxOpen={lightbox !== null} renderImage={renderImage} />

        {lightboxItem && (
          <Dialog labelledBy={titleId} className="lightbox" onClose={() => setLightbox(null)}
            onKeyDown={(event) => {
              if (!['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
              event.preventDefault();
              moveLightbox(event.key === 'ArrowLeft' ? -1 : 1);
            }}>
            <img src={lightboxItem.image} width={760} height={950} alt={lightboxItem.description} />
            <div className="lightbox-copy">
              <div>
                <p className="eyebrow">{lightboxItem.category.replace(/^Fashion · /u, '')}</p>
                <h3 id={titleId} aria-live="polite">{lightboxItem.title}</h3>
              </div>
              <div className="gallery-controls" role="group" aria-label="Enlarged image controls">
                <button type="button" className="icon-button" aria-label="Previous enlarged image" onClick={() => moveLightbox(-1)}><ArrowLeft size={19} aria-hidden="true" /></button>
                <button type="button" className="icon-button" aria-label="Next enlarged image" onClick={() => moveLightbox(1)}><ArrowRight size={19} aria-hidden="true" /></button>
              </div>
            </div>
          </Dialog>
        )}
      </Container>
    </section>
  );
});
