import { Fragment } from 'react';
import type { Sport } from '@/content/sports';
import { getSport } from '@/helpers/sports';
import { TransitionLink } from '@/components/ui/transition-link/transition-link';
import './sport-level.less';

interface SportLevelProps {
  sport: Sport;
}

export const SportLevel = ({ sport }: SportLevelProps) => {
  const { label, note, beginner, startWith = [] } = sport.level;
  return (
    <div className="sport-level">
      <span className={`sport-level__badge ${beginner ? 'sport-level__badge--beginner' : ''}`}>
        {beginner && <span aria-hidden="true">✓</span>}
        {label}
      </span>
      <span className="sport-level__note">{note}</span>
      {startWith.length > 0 && (
        <span className="sport-level__start">
          Začni s:{' '}
          {startWith.map(getSport).map((start, index) => (
            <Fragment key={start.id}>
              {index > 0 && ' alebo '}
              <TransitionLink href={`/kurz/${start.id}`} className="sport-level__link">
                {start.name}
              </TransitionLink>
            </Fragment>
          ))}
        </span>
      )}
    </div>
  );
};
