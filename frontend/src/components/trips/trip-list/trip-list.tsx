'use client';

import { useState } from 'react';
import { LAYERS } from '@/content/sports';
import { TRIP_KINDS, TRIPS } from '@/content/trips';
import { ChoiceChip } from '@/components/ui/choice-chip/choice-chip';
import { LayerIcon } from '@/components/ui/layer-icon/layer-icon';
import { TripFeature } from '../trip-feature/trip-feature';
import { filterTrips } from './trip-list.helpers';
import type { KindFilter, LayerFilter } from './trip-list.helpers';
import './trip-list.less';

export const TripList = () => {
  const [layer, setLayer] = useState<LayerFilter>('all');
  const [kind, setKind] = useState<KindFilter>('all');
  const visible = filterTrips(TRIPS, layer, kind);

  return (
    <>
      <div className="trip-list__filters" data-reveal="120">
        <div className="trip-list__group" role="group" aria-label="Filter podľa vrstvy vody">
          <ChoiceChip selected={layer === 'all'} onSelect={() => setLayer('all')}>
            Všetko
            <span className="choice-chip__count">{filterTrips(TRIPS, 'all', kind).length}</span>
          </ChoiceChip>
          {LAYERS.map((item) => (
            <ChoiceChip
              key={item.id}
              selected={layer === item.id}
              onSelect={() => setLayer(item.id)}
            >
              <LayerIcon layer={item.id} />
              {item.name}
              <span className="choice-chip__count">{filterTrips(TRIPS, item.id, kind).length}</span>
            </ChoiceChip>
          ))}
        </div>
        <div className="trip-list__group" role="group" aria-label="Filter podľa typu">
          {TRIP_KINDS.map((item) => (
            <ChoiceChip
              key={item.id}
              selected={kind === item.id}
              onSelect={() => setKind(kind === item.id ? 'all' : item.id)}
            >
              {item.label}
              <span className="choice-chip__count">
                {filterTrips(TRIPS, layer, item.id).length}
              </span>
            </ChoiceChip>
          ))}
        </div>
      </div>
      {visible.length > 0 ? (
        <div className="trip-list">
          {visible.map((trip) => (
            <TripFeature key={trip.id} trip={trip} />
          ))}
        </div>
      ) : (
        <p className="trip-list__empty">
          Takúto kombináciu teraz nemáme.{' '}
          <button
            type="button"
            className="trip-list__reset"
            onClick={() => {
              setLayer('all');
              setKind('all');
            }}
          >
            Zobraziť všetko
          </button>
        </p>
      )}
    </>
  );
};
