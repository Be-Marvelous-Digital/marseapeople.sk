'use client';

import { useState } from 'react';
import { typo } from '@unite/contracts';
import { LAYERS, SPECIAL_CATEGORIES, SPORTS } from '@/content/sports';
import type { LayerId, SpecialCategoryId } from '@/content/sports';
import { beginnerSports, getSportCategoryId, sportsInWaterLayer } from '@/helpers/sports';
import { ChoiceChip } from '@/components/ui/choice-chip/choice-chip';
import { SportCard } from '../sport-card/sport-card';
import './sport-grid.less';

type Filter = LayerId | SpecialCategoryId | 'all';

const TABS: { id: Filter; label: string; count: number }[] = [
  { id: 'all', label: 'Všetko', count: SPORTS.length },
  ...LAYERS.map((layer) => ({
    id: layer.id,
    label: layer.name,
    count: sportsInWaterLayer(layer.id).length,
  })),
  ...SPECIAL_CATEGORIES.map((category) => ({
    id: category.id,
    label: category.name,
    count: SPORTS.filter((sport) => sport.specialCategory === category.id).length,
  })),
];

const BEGINNER_COUNT = beginnerSports().length;

export const SportGrid = () => {
  const [filter, setFilter] = useState<Filter>('all');
  const [beginnersOnly, setBeginnersOnly] = useState(false);
  const visible = SPORTS.filter(
    (sport) =>
      (filter === 'all' || getSportCategoryId(sport) === filter) &&
      (!beginnersOnly || sport.level.beginner),
  );

  return (
    <>
      <div className="sport-grid__tabs" data-reveal="120">
        <div className="sport-grid__group" role="group" aria-label="Filter podľa kategórie">
          {TABS.map((tab) => (
            <ChoiceChip
              key={tab.id}
              selected={filter === tab.id}
              onSelect={() => setFilter(tab.id)}
            >
              {tab.label}
              <span className="choice-chip__count">{tab.count}</span>
            </ChoiceChip>
          ))}
        </div>
        <ChoiceChip selected={beginnersOnly} onSelect={() => setBeginnersOnly(!beginnersOnly)}>
          ✓ Bez skúseností
          <span className="choice-chip__count">{BEGINNER_COUNT}</span>
        </ChoiceChip>
      </div>
      <p className="sport-grid__lead" data-reveal="160">
        {typo(
          `${BEGINNER_COUNT} z ${SPORTS.length} kurzov zvládneš úplne od nuly. Výstroj požičiame, ty prines plavky a chuť.`,
        )}
      </p>
      <div className="sport-grid">
        {visible.map((sport, index) => (
          <SportCard key={sport.id} sport={sport} revealDelay={(index % 3) * 80} />
        ))}
      </div>
    </>
  );
};
