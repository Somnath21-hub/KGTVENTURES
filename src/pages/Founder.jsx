import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import Button from '../components/Button';
import ChoicePanel from '../components/ChoicePanel';
import Container from '../components/Container';
import SectionHeading from '../components/SectionHeading';

const { founder } = siteConfig;
const milestones = founder.milestones.map(({ label, description }) => ({ title: label, description }));

export default function Founder() {
  return (
    <>
      <section className="section page-start">
        <Container className="editorial-split founder-hero">
          <div>
            <SectionHeading as="h1" eyebrow="Founder & CEO" title={<>Kunal <em>Gupta</em></>} description={founder.location} />
            <blockquote>“{founder.quote}”</blockquote>
            <div className="button-row">
              <Button href="#founder-story">Read the story <ArrowDownRight size={17} aria-hidden="true" /></Button>
              <Button to="/contact" variant="secondary">Get in touch <ArrowUpRight size={17} aria-hidden="true" /></Button>
            </div>
          </div>
          <figure className="founder-photo">
            <img src={founder.image} srcSet={`${founder.imageSmall} 420w, ${founder.image} 760w`}
              sizes="(max-width: 759px) calc(100vw - 40px), 42vw"
              width={760} height={950} alt="Kunal Gupta seated at his desk in Ranchi" fetchpriority="high" />
          </figure>
        </Container>
      </section>

      <section id="founder-story" className="section section--paper" tabIndex={-1}>
        <Container className="reading-layout">
          <div>
            <SectionHeading eyebrow="Executive profile" title="From the founder’s desk" />
            <dl className="founder-facts">
              <div><dt>Role</dt><dd>{founder.role}</dd></div>
              <div><dt>Company</dt><dd>{founder.company}</dd></div>
              <div><dt>Backed by</dt><dd>{founder.backedBy}</dd></div>
              <div><dt>Location</dt><dd>{founder.shortLocation}</dd></div>
            </dl>
          </div>
          <div className="prose">{founder.story.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div>
        </Container>
      </section>

      <section className="section section--surface">
        <Container>
          <SectionHeading eyebrow="Operating philosophy" title="How we think" />
          <div className="information-grid information-grid--four">
            {founder.pillars.map(({ title, description }) => (
              <article className="information-card" key={title}><h3>{title}</h3><p>{description}</p></article>
            ))}
          </div>
        </Container>
      </section>

      <section className="section">
        <Container>
          <SectionHeading eyebrow="The journey" title="Milestones" />
          <ChoicePanel items={milestones} label="Company milestones">
            {({ title, description }) => <><h3>{title}</h3><p>{description}</p></>}
          </ChoicePanel>
        </Container>
      </section>
    </>
  );
}
