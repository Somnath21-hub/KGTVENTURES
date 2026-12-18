import { ArrowUpRight } from 'lucide-react';
import Button from '../components/Button';
import Container from '../components/Container';
import SectionHeading from '../components/SectionHeading';

export default function NotFound() {
  return (
    <section className="section page-start not-found">
      <Container>
        <SectionHeading as="h1" eyebrow="404" title="Page not found" description="The page may have moved. You can return home or browse our ventures." />
        <div className="button-row">
          <Button to="/">Back to home <ArrowUpRight size={17} aria-hidden="true" /></Button>
          <Button to="/brands" variant="secondary">Browse ventures</Button>
        </div>
      </Container>
    </section>
  );
}
