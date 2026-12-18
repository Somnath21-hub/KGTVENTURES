import { BadgeCheck, Compass, Gem, HeartHandshake, Lightbulb, Sprout, Target, Telescope } from 'lucide-react';
import { purpose, values } from '../data/company';
import Container from './Container';
import SectionHeading from './SectionHeading';

const icons = { innovation: Lightbulb, quality: BadgeCheck, integrity: Compass, customers: HeartHandshake, growth: Sprout, excellence: Gem };
const purposeIcons = { vision: Telescope, mission: Target };

export default function CompanyPrinciples() {
  return (
    <section id="vision" className="section section--paper company-principles" tabIndex={-1}>
      <Container>
        <SectionHeading eyebrow="Our direction" title={<>Vision, mission <em>&amp; values.</em></>} className="company-principles-heading" />
        <div className="purpose-spread">
          {Object.entries(purpose).map(([label, { heading, description }]) => {
            const Icon = purposeIcons[label];
            return (
              <article className={`purpose-statement purpose-statement--${label}`} key={label} data-reveal>
                {label === 'vision' && (
                  <picture className="purpose-visual" aria-hidden="true">
                    <source type="image/avif" srcSet="/images/made-of-india-960.avif 960w, /images/made-of-india-1280.avif 1280w" sizes="(max-width: 759px) 100vw, 55vw" />
                    <img src="/images/made-of-india-960.webp" width={960} height={640} alt="" loading="lazy" decoding="async" />
                  </picture>
                )}
                <div className="purpose-label">
                  <Icon size={22} strokeWidth={1.6} aria-hidden="true" />
                  <p className="eyebrow">Our {label}</p>
                </div>
                <div className="purpose-copy">
                  <h3>{heading}</h3>
                  <p>{description}</p>
                </div>
              </article>
            );
          })}
        </div>
        <div className="company-values-section" data-reveal>
          <h3 className="company-values-heading">Our values</h3>
          <ul className="company-values">
            {values.map(({ icon, title, description }) => {
              const Icon = icons[icon];
              return (
                <li key={title}>
                  <span className="company-value-icon"><Icon size={23} strokeWidth={1.6} aria-hidden="true" /></span>
                  <div>
                    <h4>{title}</h4>
                    <p>{description}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </Container>
    </section>
  );
}
