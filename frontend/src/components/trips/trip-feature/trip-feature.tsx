import Image from 'next/image';
import type { Trip } from '@/content/trips';
import { formatPrice } from '@/helpers/sports';
import { BookButton } from '@/components/ui/book-button/book-button';
import { Eyebrow } from '@/components/ui/eyebrow/eyebrow';
import { TripPhotos } from '../trip-photos/trip-photos';
import './trip-feature.less';

interface TripFeatureProps {
  trip: Trip;
}

export const TripFeature = ({ trip }: TripFeatureProps) => (
  <article className="trip-feature" data-reveal="0">
    <div className="trip-feature__media">
      <Image
        src={trip.image}
        alt={trip.name}
        fill
        sizes="(max-width: 899px) 100vw, 50vw"
        className="trip-feature__image"
      />
    </div>
    <div className="trip-feature__body">
      <Eyebrow reveal={false} className="trip-feature__where">
        {trip.where} · {trip.when}
      </Eyebrow>
      <h2 className="trip-feature__name">{trip.name}</h2>
      <p className="trip-feature__text">{trip.text}</p>
      <ul className="trip-feature__tags">
        {trip.tags.map((tag) => (
          <li key={tag} className="trip-feature__tag">
            {tag}
          </li>
        ))}
      </ul>
      {trip.photos.length > 0 && <TripPhotos photos={trip.photos} label={trip.name} />}
      <div className="trip-feature__cta">
        <BookButton
          variant="ink"
          size="lg"
          options={{
            topic: { name: trip.name, priceCents: trip.priceCents, perPerson: trip.perPerson },
          }}
        >
          Mám záujem →
        </BookButton>
        <span className="trip-feature__price">{formatPrice(trip.priceCents)}</span>
      </div>
    </div>
  </article>
);
