import { brands } from '../data/brands';
import BrandGrid from '../components/BrandGrid';
import Container from '../components/Container';
import SectionHeading from '../components/SectionHeading';

export default function Brands() {
  return (
    <section className="section page-start">
      <Container>
        <SectionHeading as="h1" eyebrow="KGT Ventures" title="Our ventures" description="Explore the portfolio, from Indian handloom and regional foods to upcoming ventures." />
        <BrandGrid brands={brands} headingAs="h2" />
      </Container>
    </section>
  );
}
