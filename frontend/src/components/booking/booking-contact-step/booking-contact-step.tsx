'use client';

import {
  EMAIL_ERROR,
  NAME_ERROR,
  PHONE_ERROR,
  isValidEmail,
  isValidName,
  isValidPhone,
} from '@/helpers/contact';
import { TextField } from '@/components/ui/text-field/text-field';
import { MESSAGE_MAX_LENGTH } from '@/services/inquiry.service';
import { useAppDispatch } from '@/store';
import { setContactField } from '@/store/slices/booking.slice';
import type { BookingContactField, BookingState } from '@/store/slices/booking.slice';
import { BookingPeople } from '../booking-people/booking-people';
import './booking-contact-step.less';

interface BookingContactStepProps {
  state: BookingState;
  showErrors: boolean;
}

export const BookingContactStep = ({ state, showErrors }: BookingContactStepProps) => {
  const dispatch = useAppDispatch();
  const update = (field: BookingContactField) => (value: string) =>
    dispatch(setContactField({ field, value }));

  const isGift = state.topic !== null && !state.topic.perPerson;

  return (
    <div className="booking-contact-step">
      {state.topic && <div className="booking-contact-step__topic">{state.topic.name}</div>}
      <h3 className="booking-contact-step__title">
        {isGift ? 'Kam ti ho pošleme?' : 'Kto ide do vody?'}
      </h3>
      <TextField
        label="Meno a priezvisko *"
        value={state.name}
        onChange={update('name')}
        placeholder="Jana Vodná"
        autoComplete="name"
        required
        error={isValidName(state.name) ? undefined : NAME_ERROR}
        showError={showErrors}
      />
      <TextField
        label="E-mail *"
        type="email"
        value={state.email}
        onChange={update('email')}
        placeholder="jana@email.sk"
        autoComplete="email"
        required
        error={isValidEmail(state.email) ? undefined : EMAIL_ERROR}
        showError={showErrors}
      />
      <TextField
        label="Telefón *"
        type="tel"
        value={state.phone}
        onChange={update('phone')}
        placeholder="0911 123 456"
        autoComplete="tel"
        required
        error={isValidPhone(state.phone) ? undefined : PHONE_ERROR}
        showError={showErrors}
      />
      {!isGift && <BookingPeople people={state.people} />}
      <TextField
        label="Poznámka"
        rows={3}
        maxLength={MESSAGE_MAX_LENGTH}
        value={state.note}
        onChange={update('note')}
        placeholder="Kedy sa ti hodí, skúsenosti, z čoho máš obavy, vek detí…"
      />
      <p className="booking-contact-step__note">
        Odoslaním dopytu nič neplatíš ani sa k ničomu nezaväzuješ. Údaje použijeme len na dohodnutie
        termínu. Viac v{' '}
        <a href="/ochrana-osobnych-udajov" target="_blank" rel="noopener">
          zásadách ochrany osobných údajov
        </a>
        .
      </p>
    </div>
  );
};
