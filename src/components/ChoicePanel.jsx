import { useId, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';

export default function ChoicePanel({ items, label, children }) {
  const id = useId();
  const [active, setActive] = useState(0);

  return (
    <div className="choice-layout">
      <div className="choice-list" role="group" aria-label={label}>
        {items.map((item, index) => (
          <button
            key={item.title}
            type="button"
            aria-pressed={index === active}
            aria-controls={`${id}-panel-${index}`}
            onClick={() => setActive(index)}
          >
            <span>{item.title}</span><ArrowUpRight size={18} aria-hidden="true" />
          </button>
        ))}
      </div>
      <div aria-live="polite">
        {items.map((item, index) => (
          <div key={item.title} id={`${id}-panel-${index}`} className="choice-panel" hidden={index !== active}>
            {children(item)}
          </div>
        ))}
      </div>
    </div>
  );
}
