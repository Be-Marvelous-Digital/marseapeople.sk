import type { ReactNode } from 'react';
import { Eyebrow } from '../eyebrow/eyebrow';
import './page-heading.less';

interface PageHeadingProps {
  eyebrow?: string;
  tone?: 'sea' | 'mist';
  size?: 'xl' | 'l';
  children: ReactNode;
}

export const PageHeading = ({ eyebrow, tone = 'sea', size = 'xl', children }: PageHeadingProps) => (
  <div className="page-heading">
    {eyebrow && <Eyebrow tone={tone}>{eyebrow}</Eyebrow>}
    <h1 className={`page-heading__title page-heading__title--${size}`} data-reveal="60">
      {children}
    </h1>
  </div>
);
