export default function SectionHeading({
  eyebrow, title, description, as: Heading = 'h2', className = '',
}) {
  return (
    <div className={`section-heading ${className}`}>
      {eyebrow && <p className="eyebrow eyebrow--rule">{eyebrow}</p>}
      <Heading className={Heading === 'h1' ? 'display-heading' : 'section-title'}>{title}</Heading>
      {description && <p className="section-description">{description}</p>}
    </div>
  );
}
