import BrandCard from './BrandCard';
import Reveal from './Reveal';

/**
 * Responsive 1/2/3-column grid rendering venture cards directly from data.
 */
export default function BrandGrid({ brands = [], headingAs = 'h3' }) {
  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
      {brands.map((brand, index) => (
        <Reveal key={brand.id} delay={index * 0.06} className="h-full">
          <BrandCard brand={brand} headingAs={headingAs} />
        </Reveal>
      ))}
    </div>
  );
}
