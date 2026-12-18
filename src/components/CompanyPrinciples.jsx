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
          <picture className="purpose-visual" aria-hidden="true">
            <source type="image/avif" srcSet="/images/made-of-india-960.avif 960w, /images/made-of-india-1280.avif 1280w" sizes="(max-width: 759px) calc(100vw - 40px), 37vw" />
            <img src="/images/made-of-india-960.webp" width={960} height={640} alt="" loading="lazy" decoding="async" />
          </picture>
          <div className="purpose-statements">
            {Object.entries(purpose).map(([label, { heading, description }]) => (
              <article className="purpose-statement" key={label}>
                <p className="eyebrow">Our {label}</p>
                <h3>{heading}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </div>
        <div className="company-values-section" data-reveal>
          <h3 className="company-values-heading">Our values</h3>
          <ul className="company-values">
            {values.map(({ icon, title }) => {
              const Icon = icons[icon];
              return (
                <li key={title}>
                  <Icon size={24} strokeWidth={1.5} aria-hidden="true" />
                  <span>{title}</span>
                </li>
              );
            })}
          </ul>
        </div>
      </Container>
    </section>
  );
}
