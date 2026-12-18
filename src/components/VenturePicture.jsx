export default function VenturePicture({ brand, sizes, decorative = false }) {
  return (
    <picture>
      {brand.featureSrcSet && <source type="image/avif" srcSet={brand.featureSrcSet} sizes={sizes} width={760} height={644} />}
      <img src={brand.image} srcSet={brand.imageSrcSet} sizes={brand.imageSrcSet ? sizes : undefined}
        width={brand.width} height={brand.height} alt={decorative ? '' : brand.imageAlt} loading="lazy" decoding="async" />
    </picture>
  );
}
