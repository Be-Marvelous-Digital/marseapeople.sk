import type { ReactNode } from 'react';
import './choice-chip.less';

interface ChoiceChipProps {
  selected: boolean;
  onSelect: () => void;
  children: ReactNode;
  tone?: 'light' | 'dark' | 'subtle';
}

export const ChoiceChip = ({ selected, onSelect, children, tone = 'light' }: ChoiceChipProps) => (
  <button
    type="button"
    aria-pressed={selected}
    className={`choice-chip choice-chip--${tone} ${selected ? 'choice-chip--selected' : ''}`}
    onClick={onSelect}
  >
    {children}
  </button>
);
