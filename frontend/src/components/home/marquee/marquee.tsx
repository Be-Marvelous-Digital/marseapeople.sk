import { SPORTS } from '@/content/sports';
import './marquee.less';

const NAMES = SPORTS.map((sport) => sport.name.toUpperCase());

export const Marquee = () => (
  <div className="marquee" aria-hidden="true">
    <div className="marquee__track">
      {[...NAMES, ...NAMES].map((name, index) => (
        <span key={`${name}-${index}`} className="marquee__item">
          {name}
          <span className="marquee__ring" />
        </span>
      ))}
    </div>
  </div>
);
