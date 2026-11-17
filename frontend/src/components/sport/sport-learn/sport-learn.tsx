import type { Sport } from '@/content/sports';
import { Eyebrow } from '@/components/ui/eyebrow/eyebrow';
import './sport-learn.less';

interface SportLearnProps {
  sport: Sport;
}

export const SportLearn = ({ sport }: SportLearnProps) => (
  <div className="sport-learn">
    <div data-reveal="0">
      <h2 className="sport-learn__title">Čo sa naučíš</h2>
      <ol className="sport-learn__list">
        {sport.learn.map((item, index) => (
          <li key={item} className="sport-learn__item">
            <span className="sport-learn__number">0{index + 1}</span>
            {item}
          </li>
        ))}
      </ol>
    </div>
    <div className="sport-learn__who" data-reveal="60">
      <Eyebrow reveal={false} className="sport-learn__who-label">
        Pre koho
      </Eyebrow>
      <p className="sport-learn__who-text">{sport.who}</p>
    </div>
  </div>
);
