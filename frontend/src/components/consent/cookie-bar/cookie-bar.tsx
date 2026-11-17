'use client';

import Link from 'next/link';
import { useState } from 'react';
import type { AnimationEvent } from 'react';
import type { ConsentChoices } from '@/helpers/consent';
import { useConsentPersistence } from '@/hooks/useConsent';
import { useAppDispatch, useAppSelector } from '@/store';
import { showConsentView } from '@/store/slices/consent.slice';
import { AmbientBubbles } from '@/components/ui/ambient-bubbles/ambient-bubbles';
import { pillClassName } from '@/components/ui/pill-button/pill-button.helpers';
import { BubbleCookie } from '../bubble-cookie/bubble-cookie';
import { CookiePreferences } from '../cookie-preferences/cookie-preferences';
import './cookie-bar.less';

const NECESSARY_ONLY: ConsentChoices = { analytics: false, marketing: false };
const ALL: ConsentChoices = { analytics: true, marketing: true };

export const CookieBar = () => {
  const dispatch = useAppDispatch();
  const { hydrated, open, view, choices } = useAppSelector((root) => root.consent);
  const persist = useConsentPersistence();
  const [leaving, setLeaving] = useState(false);

  if (!hydrated || (!open && !leaving)) return null;

  const decide = (next: ConsentChoices) => {
    setLeaving(true);
    persist(next);
  };

  const finish = (event: AnimationEvent<HTMLElement>) => {
    if (event.target === event.currentTarget && leaving) setLeaving(false);
  };

  return (
    <section
      className={`cookie-bar ${leaving ? 'cookie-bar--leaving' : ''}`}
      role="dialog"
      aria-labelledby="cookie-bar-title"
      onAnimationEnd={finish}
    >
      <AmbientBubbles count={10} />
      <div className="cookie-bar__content">
        <div className="cookie-bar__head">
          <BubbleCookie />
          <h2 id="cookie-bar-title" className="cookie-bar__title">
            Cookies? My sme skôr na bublinky.
          </h2>
        </div>
        {view === 'intro' ? (
          <>
            <p className="cookie-bar__text">
              Teraz používame len nevyhnutné úložisko, aby web fungoval. Analytiku či marketing by
              sme zapli iba s tvojím súhlasom.{' '}
              <Link href="/cookies" className="cookie-bar__link">
                Zásady cookies
              </Link>
            </p>
            <div className="cookie-bar__actions">
              <button
                type="button"
                className={pillClassName({ variant: 'paper', size: 'sm' })}
                onClick={() => decide(ALL)}
              >
                Prijať všetko
              </button>
              <button
                type="button"
                className={pillClassName({ variant: 'paper', size: 'sm' })}
                onClick={() => decide(NECESSARY_ONLY)}
              >
                Len nevyhnutné
              </button>
              <button
                type="button"
                className="cookie-bar__settings"
                onClick={() => dispatch(showConsentView('settings'))}
              >
                Nastaviť
              </button>
            </div>
          </>
        ) : (
          <CookiePreferences initial={choices} onSave={decide} />
        )}
      </div>
    </section>
  );
};
