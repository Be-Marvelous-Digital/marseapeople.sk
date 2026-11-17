'use client';

import { useId, useState } from 'react';
import { typo } from '@unite/contracts';
import './accordion.less';

export interface AccordionItem {
  question: string;
  answer: string;
}

interface AccordionProps {
  items: AccordionItem[];
  defaultOpen?: number | null;
}

export const Accordion = ({ items, defaultOpen = 0 }: AccordionProps) => {
  const [open, setOpen] = useState<number | null>(defaultOpen);
  const baseId = useId();

  return (
    <div className="accordion">
      {items.map((item, index) => {
        const expanded = open === index;
        const panelId = `${baseId}-panel-${index}`;
        const buttonId = `${baseId}-button-${index}`;
        return (
          <div
            key={item.question}
            className={`accordion__item ${expanded ? 'accordion__item--open' : ''}`}
          >
            <h3 className="accordion__heading">
              <button
                id={buttonId}
                type="button"
                className="accordion__button"
                aria-expanded={expanded}
                aria-controls={panelId}
                onClick={() => setOpen(expanded ? null : index)}
              >
                {item.question}
                <span className="accordion__icon" aria-hidden="true" />
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              className="accordion__panel"
              inert={!expanded}
            >
              <div className="accordion__inner">
                <p className="accordion__answer">{typo(item.answer)}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};
