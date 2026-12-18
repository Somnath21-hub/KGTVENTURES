import { BadgeCheck, Compass, Gem, HeartHandshake, Lightbulb, Sprout } from 'lucide-react';
import { purpose, values } from '../data/company';
import Container from './Container';
import SectionHeading from './SectionHeading';

const icons = { innovation: Lightbulb, quality: BadgeCheck, integrity: Compass, customers: HeartHandshake, growth: Sprout, excellence: Gem };

export default function CompanyPrinciples() {
  return (
    <section id="vision" className="section section--paper company-principles" tabIndex={-1}>
      <Container>
        <SectionHeading eyebrow="Our direction" title={<>Vision, mission <em>&amp; values.</em></>} className="company-principles-heading" />
        <div className="purpose-spread" data-reveal>
          {Object.entries(purpose).map(([label, { heading, description }]) => (
            <div className="purpose-statement" key={label}>
              <p className="eyebrow">{label}</p>
              <h3>{heading}</h3>
              <p>{description}</p>
            </div>
          ))}
        </div>
        <ul className="company-values" data-reveal>
          {values.map(({ icon, title, description }) => {
            const Icon = icons[icon];
            return (
              <li key={title}>
                <Icon size={21} aria-hidden="true" />
                <h3>{title}</h3>
                <p>{description}</p>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
