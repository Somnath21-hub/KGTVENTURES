export default function StudioImage({ priority = false }) {
  const sizes = '(max-width: 759px) calc(100vw - 40px), (max-width: 1500px) 41vw, 620px';
  return (
    <picture>
      <source type="image/avif" srcSet="/images/kgt-studio-480.avif 480w, /images/kgt-studio-840.avif 840w" sizes={sizes} />
      <img src="/images/kgt-studio-840.webp"
        srcSet="/images/kgt-studio-480.webp 480w, /images/kgt-studio-840.webp 840w" sizes={sizes}
        width={840} height={1050} loading={priority ? undefined : 'lazy'} fetchpriority={priority ? 'high' : undefined}
        alt="Textile swatches, packaging studies and traditional biscuits on a studio worktable" />
    </picture>
  );
}
