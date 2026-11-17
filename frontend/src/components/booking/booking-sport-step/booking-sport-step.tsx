'use client';

import { LAYERS, SPECIAL_CATEGORIES } from '@/content/sports';
import { formatPrice, sportsInSpecialCategory, sportsInWaterLayer } from '@/helpers/sports';
import { ChoiceChip } from '@/components/ui/choice-chip/choice-chip';
import { useAppDispatch } from '@/store';
import { selectProgram, selectSport } from '@/store/slices/booking.slice';
import type { BookingSelection } from '../booking.helpers';
import './booking-sport-step.less';

interface BookingSportStepProps {
  selection: BookingSelection;
  programIndex: number;
}

export const BookingSportStep = ({ selection, programIndex }: BookingSportStepProps) => {
  const dispatch = useAppDispatch();
  return (
    <div className="booking-sport-step">
      <h3 className="booking-sport-step__title">Čo chceš zažiť?</h3>
      {LAYERS.map((layer) => (
        <div key={layer.id} className="booking-sport-step__group">
          <div className="booking-sport-step__label">{layer.name}</div>
          <div className="booking-sport-step__chips">
            {sportsInWaterLayer(layer.id).map((sport) => (
              <ChoiceChip
                key={sport.id}
                tone="subtle"
                selected={sport.id === selection.sport.id}
                onSelect={() => dispatch(selectSport(sport.id))}
              >
                {sport.name}
              </ChoiceChip>
            ))}
          </div>
        </div>
      ))}
      {SPECIAL_CATEGORIES.map((category) => (
        <div key={category.id} className="booking-sport-step__group">
          <div className="booking-sport-step__label">{category.name}</div>
          <div className="booking-sport-step__chips">
            {sportsInSpecialCategory(category.id).map((sport) => (
              <ChoiceChip
                key={sport.id}
                tone="subtle"
                selected={sport.id === selection.sport.id}
                onSelect={() => dispatch(selectSport(sport.id))}
              >
                {sport.name}
              </ChoiceChip>
            ))}
          </div>
        </div>
      ))}
      <div className="booking-sport-step__group" role="radiogroup" aria-label="Program">
        <div className="booking-sport-step__label">Program</div>
        {selection.sport.programs.map((program, index) => (
          <button
            key={program.name}
            type="button"
            role="radio"
            aria-checked={index === programIndex}
            className={`booking-sport-step__program ${index === programIndex ? 'booking-sport-step__program--selected' : ''}`}
            onClick={() => dispatch(selectProgram(index))}
          >
            <span className="booking-sport-step__radio" />
            <span className="booking-sport-step__program-text">
              <span className="booking-sport-step__program-name">{program.name}</span>
              <span className="booking-sport-step__program-detail">{program.detail}</span>
            </span>
            <span className="booking-sport-step__price">{formatPrice(program.priceCents)}</span>
          </button>
        ))}
      </div>
    </div>
  );
};
