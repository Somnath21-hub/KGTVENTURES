import { useEffect, useId, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { CheckCircle2, Mail, MapPin, Phone } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import Container from '../components/Container';
import SectionHeading from '../components/SectionHeading';
import Button from '../components/Button';
import Reveal from '../components/Reveal';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const TOPIC_SUBJECTS = {
  privacy: 'Privacy Inquiry',
  terms: 'Terms Inquiry',
};

/**
 * Contact page featuring a validated client-side inquiry form and contact details block.
 */
export default function Contact() {
  const [searchParams] = useSearchParams();
  const baseId = useId();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const topic = searchParams.get('topic');
    if (topic && TOPIC_SUBJECTS[topic]) {
      setFormData((prev) => ({
        ...prev,
        subject: prev.subject || TOPIC_SUBJECTS[topic],
      }));
    }
  }, [searchParams]);

  const validate = (values) => {
    const nextErrors = {};
    if (!values.name.trim()) {
      nextErrors.name = 'Please enter your name.';
    }
    if (!values.email.trim()) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!EMAIL_REGEX.test(values.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!values.subject.trim()) {
      nextErrors.subject = 'Please enter a subject.';
    }
    if (!values.message.trim()) {
      nextErrors.message = 'Please enter your message.';
    } else if (values.message.trim().length < 10) {
      nextErrors.message = 'Please share a bit more detail (at least 10 characters).';
    }
    return nextErrors;
  };

  const handleChange = (field) => (event) => {
    const value = event.target.value;
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }));
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const validationErrors = validate(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    // Placeholder submit handler (no backend)
    setErrors({});
    setSubmitted(true);
  };

  const handleReset = () => {
    setFormData({ name: '', email: '', subject: '', message: '' });
    setErrors({});
    setSubmitted(false);
  };

  const pageTitle = `Contact | ${siteConfig.name}`;
  const pageDescription = `Get in touch with ${siteConfig.name} (${siteConfig.legalName}) for partnerships, venture inquiries, or general questions.`;

  const inputClasses =
    'mt-2 w-full rounded-brand border border-white/15 bg-white/[0.04] px-4 py-3 font-sans text-sm text-ink placeholder:text-muted transition-colors focus:border-accent focus:outline-none sm:text-base';

  return (
    <>
      <Helmet>
        <title>{pageTitle}</title>
        <meta name="description" content={pageDescription} />
        <meta property="og:title" content={pageTitle} />
        <meta property="og:description" content={pageDescription} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={`${siteConfig.siteUrl}/contact`} />
        <meta name="twitter:card" content="summary" />
        <meta name="twitter:title" content={pageTitle} />
        <meta name="twitter:description" content={pageDescription} />
      </Helmet>

      <section className="bg-canvas/75 pb-24 pt-32 backdrop-blur-[2px] sm:pb-32 sm:pt-40">
        <Container>
          <Reveal>
            <SectionHeading
              as="h1"
              eyebrow="Contact"
              title="Get in Touch"
              description="Whether you are a craft partner, creator, or curious customer, we would love to hear from you."
            />
          </Reveal>

          <div className="mt-14 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
            {/* Contact form */}
            <div className="lg:col-span-7">
              <Reveal>
                {submitted ? (
                  <div
                    role="status"
                    aria-live="polite"
                    className="glass-card rounded-brand p-8 sm:p-10"
                  >
                    <CheckCircle2 className="h-7 w-7 text-accent" aria-hidden="true" />
                    <h2 className="mt-4 font-serif text-2xl font-medium text-ink">
                      Message received
                    </h2>
                    <p className="mt-2 font-sans text-base font-light leading-relaxed text-muted">
                      Thank you, <span className="font-medium text-ink">{formData.name}</span>.
                      Your inquiry regarding &ldquo;{formData.subject}&rdquo; has been recorded. We
                      will respond at <span className="font-medium text-ink">{formData.email}</span>{' '}
                      shortly.
                    </p>
                    <div className="mt-6">
                      <Button variant="secondary" size="sm" onClick={handleReset}>
                        Send another message
                      </Button>
                    </div>
                  </div>
                ) : (
                  <form
                    onSubmit={handleSubmit}
                    noValidate
                    className="glass-card space-y-6 rounded-brand p-6 sm:p-8"
                  >
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor={`${baseId}-name`}
                          className="block font-sans text-xs font-medium uppercase tracking-[0.16em] text-ink/80"
                        >
                          Name
                        </label>
                        <input
                          id={`${baseId}-name`}
                          type="text"
                          name="name"
                          autoComplete="name"
                          value={formData.name}
                          onChange={handleChange('name')}
                          placeholder="Your full name"
                          aria-invalid={Boolean(errors.name)}
                          aria-describedby={errors.name ? `${baseId}-name-err` : undefined}
                          className={inputClasses}
                        />
                        {errors.name && (
                          <p
                            id={`${baseId}-name-err`}
                            role="alert"
                            className="mt-1.5 text-sm text-red-400"
                          >
                            {errors.name}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor={`${baseId}-email`}
                          className="block font-sans text-xs font-medium uppercase tracking-[0.16em] text-ink/80"
                        >
                          Email
                        </label>
                        <input
                          id={`${baseId}-email`}
                          type="email"
                          name="email"
                          autoComplete="email"
                          value={formData.email}
                          onChange={handleChange('email')}
                          placeholder="you@example.com"
                          aria-invalid={Boolean(errors.email)}
                          aria-describedby={errors.email ? `${baseId}-email-err` : undefined}
                          className={inputClasses}
                        />
                        {errors.email && (
                          <p
                            id={`${baseId}-email-err`}
                            role="alert"
                            className="mt-1.5 text-sm text-red-400"
                          >
                            {errors.email}
                          </p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor={`${baseId}-subject`}
                        className="block font-sans text-xs font-medium uppercase tracking-[0.16em] text-ink/80"
                      >
                        Subject
                      </label>
                      <input
                        id={`${baseId}-subject`}
                        type="text"
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange('subject')}
                        placeholder="How can we help?"
                        aria-invalid={Boolean(errors.subject)}
                        aria-describedby={errors.subject ? `${baseId}-subject-err` : undefined}
                        className={inputClasses}
                      />
                      {errors.subject && (
                        <p
                          id={`${baseId}-subject-err`}
                          role="alert"
                          className="mt-1.5 text-sm text-red-400"
                        >
                          {errors.subject}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor={`${baseId}-message`}
                        className="block font-sans text-xs font-medium uppercase tracking-[0.16em] text-ink/80"
                      >
                        Message
                      </label>
                      <textarea
                        id={`${baseId}-message`}
                        name="message"
                        rows={5}
                        value={formData.message}
                        onChange={handleChange('message')}
                        placeholder="Tell us a little about your inquiry..."
                        aria-invalid={Boolean(errors.message)}
                        aria-describedby={errors.message ? `${baseId}-message-err` : undefined}
                        className={inputClasses}
                      />
                      {errors.message && (
                        <p
                          id={`${baseId}-message-err`}
                          role="alert"
                          className="mt-1.5 text-sm text-red-400"
                        >
                          {errors.message}
                        </p>
                      )}
                    </div>

                    <Button type="submit" variant="primary">
                      Send Message
                    </Button>
                  </form>
                )}
              </Reveal>
            </div>

            {/* Direct contact details (placeholders from siteConfig.js) */}
            <div className="lg:col-span-5">
              <Reveal delay={0.08}>
                <div className="glass-card rounded-brand p-7 sm:p-8">
                  <p className="font-sans text-[11px] font-medium uppercase tracking-[0.25em] text-accent">
                    Direct Reach
                  </p>
                  <h2 className="mt-3 font-serif text-2xl font-medium text-ink">
                    {siteConfig.name}
                  </h2>
                  <p className="mt-1 font-sans text-sm font-light text-muted">
                    {siteConfig.legalName}
                  </p>

                  {/* PLACEHOLDER: Update contact details in src/data/siteConfig.js */}
                  <dl className="mt-8 space-y-6 text-sm">
                    <div className="flex items-start gap-3.5">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-brand border border-white/10 bg-canvas">
                        <Mail className="h-4 w-4 text-accent" aria-hidden="true" />
                      </div>
                      <div>
                        <dt className="font-sans text-xs font-medium uppercase tracking-[0.16em] text-ink/80">
                          Email
                        </dt>
                        <dd className="mt-1 font-light text-muted">
                          <a
                            href={`mailto:${siteConfig.contact.email}`}
                            className="transition-colors hover:text-accent"
                          >
                            {siteConfig.contact.email}
                          </a>
                        </dd>
                      </div>
                    </div>

                    <div className="flex items-start gap-3.5">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-brand border border-white/10 bg-canvas">
                        <Phone className="h-4 w-4 text-accent" aria-hidden="true" />
                      </div>
                      <div>
                        <dt className="font-sans text-xs font-medium uppercase tracking-[0.16em] text-ink/80">
                          Phone
                        </dt>
                        <dd className="mt-1 font-light text-muted">{siteConfig.contact.phone}</dd>
                      </div>
                    </div>

                    <div className="flex items-start gap-3.5">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-brand border border-white/10 bg-canvas">
                        <MapPin className="h-4 w-4 text-accent" aria-hidden="true" />
                      </div>
                      <div>
                        <dt className="font-sans text-xs font-medium uppercase tracking-[0.16em] text-ink/80">
                          Office
                        </dt>
                        <dd className="mt-1 font-light text-muted">{siteConfig.contact.address}</dd>
                      </div>
                    </div>
                  </dl>
                </div>
              </Reveal>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
