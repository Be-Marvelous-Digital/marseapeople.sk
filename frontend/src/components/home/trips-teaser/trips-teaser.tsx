import Image from 'next/image';
import { TRIPS } from '@/content/trips';
import { formatPrice } from '@/helpers/sports';
import { pillClassName } from '@/components/ui/pill-button/pill-button.helpers';
import { TransitionLink } from '@/components/ui/transition-link/transition-link';
import './trips-teaser.less';

export const TripsTeaser = () => (
  <section className="trips-teaser" aria-labelledby="trips-teaser-title">
    <div className="trips-teaser__inner">
      <div className="trips-teaser__head">
        <h2 id="trips-teaser-title" className="trips-teaser__title" data-reveal="0">
          Keď ti
          <br />
          nestačí jazero.
        </h2>
        <TransitionLink
          href="/vylety"
          className={pillClassName({ variant: 'outline', size: 'md' })}
          data-reveal="80"
        >
          Všetky výlety a kempy →
        </TransitionLink>
      </div>
      <div className="trips-teaser__grid">
        {TRIPS.slice(0, 3).map((trip, index) => (
          <TransitionLink
            key={trip.id}
            href="/vylety"
            className="trips-teaser__card"
            data-reveal={String(index * 90)}
          >
            <Image
              src={trip.image}
              alt={trip.name}
              fill
              sizes="(max-width: 899px) 100vw, 33vw"
              className="trips-teaser__image"
            />
            <span className="trips-teaser__shade" />
            <span className="trips-teaser__text">
              <span className="trips-teaser__where">
                {trip.where} · {trip.when}
              </span>
              <span className="trips-teaser__name">{trip.name}</span>
              <span className="trips-teaser__price">{formatPrice(trip.priceCents)}</span>
            </span>
          </TransitionLink>
        ))}
      </div>
    </div>
  </section>
);
