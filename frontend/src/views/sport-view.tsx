import type { Sport } from '@/content/sports';
import { RelatedSports } from '@/components/sport/related-sports/related-sports';
import { SportBooking } from '@/components/sport/sport-booking/sport-booking';
import { SportFaq } from '@/components/sport/sport-faq/sport-faq';
import { SportGallery } from '@/components/sport/sport-gallery/sport-gallery';
import { SportHero } from '@/components/sport/sport-hero/sport-hero';
import { SportLearn } from '@/components/sport/sport-learn/sport-learn';
import './sport-view.less';

interface SportViewProps {
  sport: Sport;
}

export const SportView = ({ sport }: SportViewProps) => (
  <main>
    <SportHero sport={sport} />
    <section className="sport-view__details" aria-label="Detail kurzu">
      <SportLearn sport={sport} />
      <SportBooking sport={sport} />
    </section>
    <SportFaq sport={sport} />
    <section className="sport-view__gallery" aria-labelledby="sport-gallery-title">
      <h2 id="sport-gallery-title" className="sport-view__gallery-title" data-reveal="0">
        Galéria
      </h2>
      <SportGallery photos={sport.gallery} label={sport.name} />
    </section>
    <RelatedSports sport={sport} />
  </main>
);
