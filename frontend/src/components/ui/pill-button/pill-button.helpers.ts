export type PillVariant = 'coral' | 'ink' | 'paper' | 'outline' | 'outline-light' | 'glass';
export type PillSize = 'sm' | 'md' | 'lg' | 'xl';

export interface PillStyle {
  variant?: PillVariant;
  size?: PillSize;
  block?: boolean;
  className?: string;
}

export function pillClassName({ variant = 'coral', size = 'md', block, className }: PillStyle) {
  return ['pill', `pill--${variant}`, `pill--${size}`, block && 'pill--block', className]
    .filter(Boolean)
    .join(' ');
}
