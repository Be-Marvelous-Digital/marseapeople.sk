import { PLACES } from '@/content/story';
import './places-list.less';

export const PlacesList = () => (
  <section className="places-list" aria-labelledby="places-title">
    <div className="places-list__inner">
      <div className="places-list__head">
        <h2 id="places-title" className="places-list__title" data-reveal="0">
          20 miest,
          <br />
          kde nás nájdeš.
        </h2>
        <p className="places-list__lead" data-reveal="60">
          Od Zlatých pieskov po Počúvadlo. Kurz robíme tam, kde ti to sedí. Stačí to napísať do
          dopytu.
        </p>
      </div>
      <ul className="places-list__items">
        {PLACES.map((place, index) => (
          <li key={place} className="places-list__item" data-reveal={String((index % 6) * 40)}>
            {place}
          </li>
        ))}
      </ul>
    </div>
  </section>
);
