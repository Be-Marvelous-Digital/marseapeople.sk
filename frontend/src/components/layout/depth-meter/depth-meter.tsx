'use client';

import { useEffect, useRef } from 'react';
import './depth-meter.less';

const MAX_DEPTH = 39;

export const DepthMeter = () => {
  const dotRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      const progress = scrollable > 0 ? Math.min(1, window.scrollY / scrollable) : 0;
      dotRef.current?.style.setProperty('--progress', String(progress));
      if (labelRef.current) {
        labelRef.current.textContent =
          progress < 0.005 ? '0 m' : `−${Math.round(progress * MAX_DEPTH)} m`;
      }
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div className="depth-meter" aria-hidden="true">
      <div className="depth-meter__title">HĹBKA</div>
      <div className="depth-meter__track">
        <div ref={dotRef} className="depth-meter__dot" />
      </div>
      <div ref={labelRef} className="depth-meter__value">
        0 m
      </div>
    </div>
  );
};
