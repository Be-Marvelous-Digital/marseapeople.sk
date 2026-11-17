import Image from 'next/image';
import { typo } from '@unite/contracts';
import type { Sport } from '@/content/sports';
import {
  formatFromPrice,
  getSportCategory,
  getSportCategoryId,
  longestWordLength,
} from '@/helpers/sports';
import { BookButton } from '@/components/ui/book-button/book-button';
import { Eyebrow } from '@/components/ui/eyebrow/eyebrow';
import { LayerIcon } from '@/components/ui/layer-icon/layer-icon';
import { TransitionLink } from '@/components/ui/transition-link/transition-link';
import { SportLevel } from '../sport-level/sport-level';
import './sport-hero.less';

interface SportHeroProps {
  sport: Sport;
}

function titleLength(name: string): number {
  return Math.min(16, Math.max(5, longestWordLength(name)));
}

export const SportHero = ({ sport }: SportHeroProps) => {
  const category = getSportCategory(sport);
  return (
    <section className="sport-hero">
      <div className="sport-hero__inner">
        <nav className="sport-hero__crumbs" aria-label="Omrvinky">
          <TransitionLink href="/kurzy">Kurzy</TransitionLink>
          <span aria-hidden="true">/</span>
          <span>{category.name}</span>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{sport.name}</span>
        </nav>
        <div className="sport-hero__grid">
          <div className="sport-hero__heading">
            <Eyebrow className="sport-hero__layer">
              <LayerIcon layer={getSportCategoryId(sport)} className="sport-hero__layer-icon" />
              {category.name}
            </Eyebrow>
            <h1
              className={`sport-hero__title sport-hero__title--len-${titleLength(sport.name)}`}
              data-reveal="60"
            >
              {sport.name}
            </h1>
            <p className="sport-hero__tag" data-reveal="120">
              {sport.tag}
            </p>
          </div>
          <div className="sport-hero__intro" data-reveal="180">
            <SportLevel sport={sport} />
            <p className="sport-hero__text">{typo(sport.intro)}</p>
            <div className="sport-hero__cta">
              <BookButton options={{ sportId: sport.id, step: 0 }} size="lg">
                Mám záujem →
              </BookButton>
              <div className="sport-hero__price">
                <span className="sport-hero__price-label">cena</span>{' '}
                <b className="sport-hero__price-value">{formatFromPrice(sport)}</b>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="sport-hero__cover">
        <Image
          src={sport.image}
          alt={sport.name}
          fill
          priority
          sizes="(max-width: 1400px) 100vw, 87.5rem"
          className="sport-hero__image"
        />
      </div>
      <dl className="sport-hero__facts">
        {sport.facts.map((fact) => (
          <div key={fact.label} className="sport-hero__fact">
            <dt className="sport-hero__fact-label">{fact.label}</dt>
            <dd className="sport-hero__fact-value">{fact.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
};
