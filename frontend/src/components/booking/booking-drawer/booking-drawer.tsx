'use client';

import { useEffect, useRef, useState } from 'react';
import { typo } from '@unite/contracts';
import { useTransitionApi } from '@/components/layout/page-transition/transition-context';
import { useInquiry } from '@/hooks/useInquiry';
import { useAppDispatch, useAppSelector } from '@/store';
import { closeBooking, goToStep, markSent } from '@/store/slices/booking.slice';
import { BookingContactStep } from '../booking-contact-step/booking-contact-step';
import { BookingFooter } from '../booking-footer/booking-footer';
import { BookingProgress } from '../booking-progress/booking-progress';
import { BookingSent } from '../booking-sent/booking-sent';
import { BookingSportStep } from '../booking-sport-step/booking-sport-step';
import {
  bookingInquiry,
  bookingMailto,
  bookingSelection,
  bookingSummary,
  bookingTotal,
  canContinue,
} from '../booking.helpers';
import './booking-drawer.less';

export const BookingDrawer = () => {
  const dispatch = useAppDispatch();
  const transition = useTransitionApi();
  const state = useAppSelector((root) => root.booking);
  const closeRef = useRef<HTMLButtonElement>(null);
  const selection = bookingSelection(state);
  const summary = bookingSummary(state);
  const mailto = bookingMailto(state);
  const ready = canContinue(state);
  const { status, submit } = useInquiry();
  const [attempted, setAttempted] = useState(false);
  const close = () => dispatch(closeBooking());

  useEffect(() => {
    if (!state.open) return;
    closeRef.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') dispatch(closeBooking());
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [state.open, dispatch]);

  const next = async () => {
    if (status === 'sending') return;
    if (!ready) {
      setAttempted(true);
      return;
    }
    if (state.step === 0) {
      dispatch(goToStep(1));
      return;
    }
    if (!(await submit(bookingInquiry(state)))) return;
    setAttempted(false);
    dispatch(markSent());
    transition?.burst();
  };

  return (
    <>
      <div
        className={`booking-drawer__scrim ${state.open ? 'booking-drawer__scrim--open' : ''}`}
        onClick={close}
        aria-hidden="true"
      />
      <aside
        className={`booking-drawer ${state.open ? 'booking-drawer--open' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby="booking-title"
        inert={!state.open}
        data-lenis-prevent=""
      >
        <div className="booking-drawer__head">
          <div className="booking-drawer__heading">
            <span className="booking-drawer__badge">✓ Nezáväzný dopyt</span>
            <h2 id="booking-title" className="booking-drawer__title">
              {state.topic ? 'Objednávka' : 'Objednať kurz'}
            </h2>
            <p className="booking-drawer__subtitle">
              {typo(
                'Nič neplatíš a k ničomu sa nezaväzuješ. Ozveme sa do 24 hodín a termín dohodneme spolu.',
              )}
            </p>
          </div>
          <button
            ref={closeRef}
            type="button"
            className="booking-drawer__close"
            aria-label="Zavrieť"
            onClick={close}
          >
            ✕
          </button>
        </div>
        {!state.sent && !state.topic && <BookingProgress current={state.step} />}
        <div className="booking-drawer__body">
          {state.sent && <BookingSent summary={summary} onClose={close} />}
          {!state.sent && state.step === 0 && (
            <BookingSportStep selection={selection} programIndex={state.programIndex} />
          )}
          {!state.sent && state.step === 1 && (
            <BookingContactStep state={state} showErrors={attempted} />
          )}
          {!state.sent && status === 'error' && (
            <p className="booking-drawer__error" role="alert">
              Odoslanie sa nepodarilo. Skús to znova alebo nám <a href={mailto}>napíš e-mail</a>.
            </p>
          )}
        </div>
        {!state.sent && (
          <BookingFooter
            summary={summary}
            total={bookingTotal(state)}
            canGoBack={state.step > 0 && !state.topic}
            canContinue={ready}
            isLastStep={state.step === 1}
            sending={status === 'sending'}
            onBack={() => dispatch(goToStep(0))}
            onNext={next}
          />
        )}
      </aside>
    </>
  );
};
