'use client';

import { useState } from 'react';
import { CONSENT_CATEGORIES } from '@/content/consent';
import type { ConsentChoices } from '@/helpers/consent';
import { pillClassName } from '@/components/ui/pill-button/pill-button.helpers';
import './cookie-preferences.less';

interface CookiePreferencesProps {
  initial: ConsentChoices;
  onSave: (choices: ConsentChoices) => void;
}

export const CookiePreferences = ({ initial, onSave }: CookiePreferencesProps) => {
  const [choices, setChoices] = useState(initial);

  return (
    <div className="cookie-preferences">
      <ul className="cookie-preferences__list">
        {CONSENT_CATEGORIES.map((category) => {
          const locked = category.id === 'necessary';
          const checked = category.id === 'necessary' ? true : choices[category.id];
          return (
            <li key={category.id} className="cookie-preferences__item">
              <div className="cookie-preferences__text">
                <span className="cookie-preferences__name" id={`consent-${category.id}`}>
                  {category.name}
                </span>
                <span className="cookie-preferences__description">{category.description}</span>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={checked}
                aria-labelledby={`consent-${category.id}`}
                aria-disabled={locked}
                className="cookie-preferences__switch"
                onClick={() => {
                  if (category.id === 'necessary') return;
                  setChoices({ ...choices, [category.id]: !checked });
                }}
              >
                <span className="cookie-preferences__knob" />
              </button>
            </li>
          );
        })}
      </ul>
      <div className="cookie-preferences__actions">
        <button
          type="button"
          className={pillClassName({ variant: 'paper', size: 'sm' })}
          onClick={() => onSave(choices)}
        >
          Uložiť výber
        </button>
        <button
          type="button"
          className={pillClassName({ variant: 'paper', size: 'sm' })}
          onClick={() => onSave({ analytics: true, marketing: true })}
        >
          Prijať všetko
        </button>
      </div>
    </div>
  );
};
