'use client';

import { useAppDispatch } from '@/store';
import { changePeople } from '@/store/slices/booking.slice';
import './booking-people.less';

interface BookingPeopleProps {
  people: number;
}

export const BookingPeople = ({ people }: BookingPeopleProps) => {
  const dispatch = useAppDispatch();
  return (
    <div className="booking-people">
      <span className="booking-people__label">Počet osôb</span>
      <span className="booking-people__counter">
        <button
          type="button"
          className="booking-people__button"
          aria-label="Menej"
          onClick={() => dispatch(changePeople(-1))}
        >
          −
        </button>
        <span className="booking-people__count" aria-live="polite">
          {people}
        </span>
        <button
          type="button"
          className="booking-people__button"
          aria-label="Viac"
          onClick={() => dispatch(changePeople(1))}
        >
          +
        </button>
      </span>
    </div>
  );
};
