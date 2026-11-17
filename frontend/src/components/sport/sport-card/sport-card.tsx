import Image from 'next/image';
import type { Sport } from '@/content/sports';
import {
  formatFromPrice,
  formatProgramCount,
  getSportCategory,
  getSportCategoryId,
} from '@/helpers/sports';
import { LayerIcon } from '@/components/ui/layer-icon/layer-icon';
import { TransitionLink } from '@/components/ui/transition-link/transition-link';
import './sport-card.less';

interface SportCardProps {
  sport: Sport;
  revealDelay: number;
}

export const SportCard = ({ sport, revealDelay }: SportCardProps) => {
  const category = getSportCategory(sport);
  return (
    <TransitionLink
      href={`/kurz/${sport.id}`}
      className="sport-card"
      data-reveal={String(revealDelay)}
    >
      <span className="sport-card__media">
        <Image
          src={sport.image}
          alt={`Kurz ${sport.name}`}
          fill
          sizes="(max-width: 699px) 100vw, (max-width: 1100px) 50vw, 33vw"
          className="sport-card__image"
        />
        <span className="sport-card__badge">
          <LayerIcon layer={getSportCategoryId(sport)} />
          {category.name}
        </span>
      </span>
      <span className="sport-card__body">
        <span className="sport-card__row">
          <span className="sport-card__name">{sport.name}</span>
          <span className="sport-card__price">{formatFromPrice(sport)}</span>
        </span>
        <span className="sport-card__tag">{sport.tag}</span>
        <span
          className={`sport-card__level ${sport.level.beginner ? 'sport-card__level--beginner' : ''}`}
        >
          {sport.level.label}
        </span>
        <span className="sport-card__programs">{formatProgramCount(sport.programs.length)} →</span>
      </span>
    </TransitionLink>
  );
};
