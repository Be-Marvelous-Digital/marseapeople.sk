import type { Sport } from '@/content/sports';
import { formatPrice } from '@/helpers/sports';
import { BookButton } from '@/components/ui/book-button/book-button';
import './sport-booking.less';

interface SportBookingProps {
  sport: Sport;
}

export const SportBooking = ({ sport }: SportBookingProps) => (
  <div className="sport-booking" data-reveal="0">
    <h2 className="sport-booking__title">Vyber si program</h2>
    <p className="sport-booking__hint">
      Pošli nezáväzný dopyt, termín dohodneme podľa počasia a tvojich možností.
    </p>
    <div className="sport-booking__programs">
      {sport.programs.map((program, programIndex) => (
        <BookButton
          key={program.name}
          unstyled
          className="sport-booking__program"
          options={{ sportId: sport.id, programIndex }}
        >
          <span className="sport-booking__program-name">{program.name}</span>
          <span className="sport-booking__program-price">{formatPrice(program.priceCents)}</span>
          <span className="sport-booking__program-detail">{program.detail}</span>
          <span className="sport-booking__program-action">Vybrať →</span>
        </BookButton>
      ))}
    </div>
  </div>
);
