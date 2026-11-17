import type { LayerId } from '@/content/sports';
import type { Trip, TripKind } from '@/content/trips';

export type LayerFilter = LayerId | 'all';
export type KindFilter = TripKind | 'all';

export function filterTrips(trips: Trip[], layer: LayerFilter, kind: KindFilter): Trip[] {
  return trips.filter(
    (trip) => (layer === 'all' || trip.layer === layer) && (kind === 'all' || trip.kind === kind),
  );
}
