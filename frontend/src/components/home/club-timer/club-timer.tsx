'use client';

import { useEffect, useRef } from 'react';
import { prefersReducedMotion } from '@/hooks/usePrefersReducedMotion';
import './club-timer.less';

const RECORD_SECONDS = 420;
const DURATION_MS = 2400;

function formatClock(seconds: number) {
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`;
}

export const ClubTimer = () => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element || prefersReducedMotion()) return;
    let frame = 0;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        observer.disconnect();
        const start = performance.now();
        const tick = (now: number) => {
          const progress = Math.min(1, (now - start) / DURATION_MS);
          const eased = 1 - Math.pow(1 - progress, 3);
          element.textContent = formatClock(Math.round(eased * RECORD_SECONDS));
          if (progress < 1) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.5 },
    );
    observer.observe(element);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div ref={ref} className="club-timer" role="timer" aria-label="Rekord 7 minút">
      {formatClock(RECORD_SECONDS)}
    </div>
  );
};
