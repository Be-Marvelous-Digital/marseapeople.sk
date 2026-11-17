import type { CategoryId } from '@/content/sports';

export interface LayerIconShape {
  wave: string;
  mark: string;
  filled: boolean;
}

function wave(y: number): string {
  return `M2 ${y}c2.2-2.6 4.5-2.6 6.7 0s4.5 2.6 6.7 0 4.4-2.6 6.6 0`;
}

const SHAPES: Record<CategoryId, LayerIconShape> = {
  nad: { wave: wave(17), mark: 'M7.5 10.5 12 6l4.5 4.5', filled: false },
  na: { wave: wave(14), mark: 'M9.6 8.4a2.4 2.4 0 1 0 4.8 0a2.4 2.4 0 1 0-4.8 0', filled: true },
  pod: { wave: wave(7), mark: 'M7.5 14.5 12 19l4.5-4.5', filled: false },
  'chladna-hlava': {
    wave: wave(18),
    mark: 'M12 3.5v9M8.1 5.75l7.8 4.5M8.1 10.25l7.8-4.5',
    filled: false,
  },
};

export function layerIconShape(id: CategoryId): LayerIconShape {
  return SHAPES[id];
}
