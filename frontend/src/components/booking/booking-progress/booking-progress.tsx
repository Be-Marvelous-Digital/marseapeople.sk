'use client';

import { useAppDispatch } from '@/store';
import { goToStep } from '@/store/slices/booking.slice';
import type { BookingStep } from '@/store/slices/booking.slice';
import './booking-progress.less';

const STEPS: { step: BookingStep; label: string }[] = [
  { step: 0, label: '1 · Kurz' },
  { step: 1, label: '2 · Kontakt' },
];

interface BookingProgressProps {
  current: BookingStep;
}

export const BookingProgress = ({ current }: BookingProgressProps) => {
  const dispatch = useAppDispatch();
  return (
    <ol className="booking-progress">
      {STEPS.map(({ step, label }) => (
        <li key={step} className="booking-progress__item">
          <button
            type="button"
            className={[
              'booking-progress__step',
              step <= current && 'booking-progress__step--done',
              step === current && 'booking-progress__step--current',
            ]
              .filter(Boolean)
              .join(' ')}
            disabled={step >= current}
            aria-current={step === current ? 'step' : undefined}
            onClick={() => dispatch(goToStep(step))}
          >
            {label}
          </button>
        </li>
      ))}
    </ol>
  );
};
