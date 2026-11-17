export const GALLERY_ROWS = 3;
export const GALLERY_COLUMNS = { desktop: 4, tablet: 3, mobile: 2 } as const;

export function overflowClasses(count: number): string[] {
  return Object.values(GALLERY_COLUMNS)
    .filter((columns) => count > columns * GALLERY_ROWS)
    .map((columns) => `sport-gallery--over-${columns * GALLERY_ROWS}`);
}
