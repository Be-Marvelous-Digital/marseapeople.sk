import { formatEur } from '@unite/contracts';
import { LAYERS, SPECIAL_CATEGORIES, SPORTS } from '@/content/sports';
import type {
  CategoryId,
  Layer,
  LayerId,
  SpecialCategory,
  SpecialCategoryId,
  Sport,
} from '@/content/sports';

export function findSport(id: string): Sport | undefined {
  return SPORTS.find((sport) => sport.id === id);
}

export function getSport(id: string): Sport {
  return findSport(id) ?? SPORTS[0]!;
}

export function getLayer(id: LayerId): Layer {
  return LAYERS.find((layer) => layer.id === id) ?? LAYERS[0]!;
}

export function getSportCategory(sport: Sport): Layer | SpecialCategory {
  if (!sport.specialCategory) return getLayer(sport.layer);
  const category = SPECIAL_CATEGORIES.find(({ id }) => id === sport.specialCategory);
  if (!category) throw new Error(`Unknown sport category: ${sport.specialCategory}`);
  return category;
}

export function getSportCategoryId(sport: Sport): CategoryId {
  return sport.specialCategory ?? sport.layer;
}

export function sportsInLayer(id: LayerId): Sport[] {
  return SPORTS.filter((sport) => sport.layer === id);
}

export function sportsInWaterLayer(id: LayerId): Sport[] {
  return SPORTS.filter((sport) => sport.layer === id && !sport.specialCategory);
}

export function sportsInSpecialCategory(id: SpecialCategoryId): Sport[] {
  return SPORTS.filter((sport) => sport.specialCategory === id);
}

export function formatPrice(cents: number | null): string {
  return cents === null ? 'na dopyt' : formatEur(cents);
}

export function formatFromPrice(sport: Sport): string {
  const prices = sport.programs
    .map((program) => program.priceCents)
    .filter((price): price is number => price !== null);
  return prices.length ? `od ${formatEur(Math.min(...prices))}` : 'na dopyt';
}

export function formatProgramCount(count: number): string {
  if (count === 1) return '1 program';
  return count < 5 ? `${count} programy` : `${count} programov`;
}

export function formatPeople(count: number): string {
  if (count === 1) return '1 osoba';
  return count < 5 ? `${count} osoby` : `${count} osôb`;
}

export function longestWordLength(text: string): number {
  return Math.max(...text.split(/\s+/).map((word) => word.length));
}

export function beginnerSports(): Sport[] {
  return SPORTS.filter((sport) => sport.level.beginner);
}
