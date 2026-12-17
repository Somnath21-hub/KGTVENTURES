import BrandCard from './BrandCard';

export default function BrandGrid({ brands, headingAs = 'h3' }) {
  return (
    <div className="venture-grid">
      {brands.map((brand) => <BrandCard key={brand.id} brand={brand} headingAs={headingAs} />)}
    </div>
  );
}
