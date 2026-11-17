'use client';

import Image from 'next/image';
import { useRef } from 'react';
import { LAYERS, SPECIAL_CATEGORIES } from '@/content/sports';
import type { CategoryId, Sport } from '@/content/sports';
import { sportsInSpecialCategory, sportsInWaterLayer } from '@/helpers/sports';
import { useScrollReached } from '@/hooks/useScrollReached';
import { LayerIcon } from '@/components/ui/layer-icon/layer-icon';
import { TransitionLink } from '@/components/ui/transition-link/transition-link';
import './depth-layers.less';

interface DepthRow {
  id: CategoryId;
  name: string;
  summary: string;
  image: string;
  alt: string;
  sports: Sport[];
}

const ROWS: DepthRow[] = [
  ...LAYERS.map((layer) => ({
    ...layer,
    alt: `Vodné športy ${layer.name.toLowerCase()}`,
    sports: sportsInWaterLayer(layer.id),
  })),
  ...SPECIAL_CATEGORIES.map((category) => ({
    ...category,
    alt: `${category.name} – plávanie v ľadovej vode`,
    sports: sportsInSpecialCategory(category.id),
  })),
];

export const DepthLayers = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const reached = useScrollReached(sectionRef, '.depth-layers__row', ROWS.length);

  return (
    <section ref={sectionRef} className="depth-layers" aria-labelledby="depth-layers-title">
      <div className="depth-layers__head">
        <h2 id="depth-layers-title" className="depth-layers__title" data-reveal="0">
          Ako hlboko
          <br />
          chceš ísť?
        </h2>
        <p className="depth-layers__lead" data-reveal="100">
          12 vodných športov v troch vrstvách. A jeden tréning pre chladnú hlavu.
        </p>
      </div>
      {ROWS.map((row, index) => (
        <div
          key={row.id}
          className={`depth-layers__row depth-layers__row--${row.id} ${reached[index] ? 'depth-layers__row--active' : ''}`}
        >
          <div className="depth-layers__media">
            <Image
              src={row.image}
              alt={row.alt}
              fill
              sizes="(max-width: 899px) 100vw, 40vw"
              className="depth-layers__image"
            />
          </div>
          <div className="depth-layers__body">
            <LayerIcon layer={row.id} className="depth-layers__icon" />
            <div className="depth-layers__content">
              <h3 className="depth-layers__name">{row.name}</h3>
              <div className="depth-layers__details">
                <p className="depth-layers__summary">{row.summary}</p>
                <div className="depth-layers__sports">
                  {row.sports.map((sport) => (
                    <TransitionLink
                      key={sport.id}
                      href={`/kurz/${sport.id}`}
                      className="depth-layers__sport"
                    >
                      {sport.name} ↗
                    </TransitionLink>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      ))}
    </section>
  );
};
