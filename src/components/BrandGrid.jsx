import BrandCard from './BrandCard';

export default function BrandGrid({ brands, headingAs = 'h3', editorial = false }) {
  return (
    <div className={editorial ? 'venture-grid venture-grid--editorial' : 'venture-grid'}>
      {brands.map((brand) => <BrandCard key={brand.id} brand={brand} headingAs={headingAs} editorial={editorial} />)}
    </div>
  );
}
