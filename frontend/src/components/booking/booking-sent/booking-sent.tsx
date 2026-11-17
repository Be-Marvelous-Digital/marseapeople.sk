'use client';

import { PillButton } from '@/components/ui/pill-button/pill-button';
import './booking-sent.less';

interface BookingSentProps {
  summary: string;
  onClose: () => void;
}

export const BookingSent = ({ summary, onClose }: BookingSentProps) => (
  <div className="booking-sent">
    <div className="booking-sent__badge" aria-hidden="true">
      ✓
    </div>
    <div className="booking-sent__title">Máme to!</div>
    <p className="booking-sent__text">
      Dopyt sme dostali. Tomáš sa ti ozve do 24 hodín a všetko s tebou doladí. Stále nič neplatíš.
    </p>
    <div className="booking-sent__summary">{summary}</div>
    <div className="booking-sent__actions">
      <PillButton variant="ink" size="lg" onClick={onClose}>
        Zavrieť
      </PillButton>
    </div>
  </div>
);
