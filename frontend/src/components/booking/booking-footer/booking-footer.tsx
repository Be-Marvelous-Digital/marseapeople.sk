'use client';

import './booking-footer.less';

interface BookingFooterProps {
  summary: string;
  total: string;
  canGoBack: boolean;
  canContinue: boolean;
  isLastStep: boolean;
  sending: boolean;
  onBack: () => void;
  onNext: () => void;
}

function nextLabel(isLastStep: boolean, sending: boolean): string {
  if (sending) return 'Odosielam…';
  return isLastStep ? 'Odoslať nezáväzný dopyt' : 'Pokračovať →';
}

export const BookingFooter = ({
  summary,
  total,
  canGoBack,
  canContinue,
  isLastStep,
  sending,
  onBack,
  onNext,
}: BookingFooterProps) => (
  <div className="booking-footer">
    <div className="booking-footer__summary">
      <span className="booking-footer__text">{summary}</span>
      <span className="booking-footer__total">{total}</span>
    </div>
    <div className="booking-footer__actions">
      {canGoBack && (
        <button type="button" className="booking-footer__back" onClick={onBack}>
          Späť
        </button>
      )}
      <button
        type="button"
        className="booking-footer__next"
        aria-disabled={!canContinue || sending}
        onClick={onNext}
      >
        {nextLabel(isLastStep, sending)}
      </button>
    </div>
  </div>
);
