'use client';

import type { RefObject } from 'react';
import './page-transition.less';

export const BUBBLE_COUNT = 42;

interface PageTransitionProps {
  overlayRef: RefObject<HTMLDivElement | null>;
  intro: boolean;
}

export const PageTransition = ({ overlayRef, intro }: PageTransitionProps) => (
  <div
    ref={overlayRef}
    className={`page-transition ${intro ? 'page-transition--intro' : ''}`}
    aria-hidden="true"
  >
    <div className="page-transition__fill">
      <span className="page-transition__intro-text">Poď do vody.</span>
    </div>
    {Array.from({ length: BUBBLE_COUNT }, (_, i) => (
      <span key={i} className="page-transition__bubble" />
    ))}
  </div>
);
