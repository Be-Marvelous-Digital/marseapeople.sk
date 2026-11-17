import type { ReactNode } from 'react';
import './eyebrow.less';

interface EyebrowProps {
  children: ReactNode;
  tone?: 'sea' | 'mist' | 'inherit';
  className?: string;
  reveal?: boolean;
}

export const Eyebrow = ({ children, tone = 'sea', className, reveal = true }: EyebrowProps) => (
  <div
    className={`eyebrow eyebrow--${tone} ${className ?? ''}`}
    data-reveal={reveal ? '0' : undefined}
  >
    {children}
  </div>
);
