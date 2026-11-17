import Image from 'next/image';
import type { Sport } from '@/content/sports';
import { formatFromPrice, getSportCategory, sportsInLayer } from '@/helpers/sports';
import { TransitionLink } from '@/components/ui/transition-link/transition-link';
import './related-sports.less';

interface RelatedSportsProps {
  sport: Sport;
}

export const RelatedSports = ({ sport }: RelatedSportsProps) => {
  const relatedSports = sportsInLayer(sport.layer).filter(
    (other) => other.id !== sport.id && other.specialCategory === sport.specialCategory,
  );
  if (!relatedSports.length) return null;

  const category = getSportCategory(sport);
  return (
    <section className="related-sports" aria-labelledby="related-title">
      <div className="related-sports__inner">
        <h2 id="related-title" className="related-sports__title" data-reveal="0">
          Ďalšie športy {category.name.toLowerCase()}
        </h2>
        <div className="related-sports__grid">
          {relatedSports.map((other) => (
            <TransitionLink
              key={other.id}
              href={`/kurz/${other.id}`}
              className="related-sports__item"
            >
              <Image
                src={other.image}
                alt={other.name}
                width={72}
                height={72}
                className="related-sports__image"
              />
              <span className="related-sports__text">
                <span className="related-sports__name">{other.name}</span>
                <span className="related-sports__price">{formatFromPrice(other)}</span>
              </span>
            </TransitionLink>
          ))}
        </div>
      </div>
    </section>
  );
};
