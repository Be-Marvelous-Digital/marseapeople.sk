'use client';

import Lenis from 'lenis';
import { useCallback, useEffect, useRef } from 'react';
import { prefersReducedMotion } from './usePrefersReducedMotion';

export function useSmoothScroll(locked: boolean) {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const lenis = new Lenis({ duration: 1.1, smoothWheel: true, autoRaf: true });
    lenisRef.current = lenis;
    return () => {
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (locked) lenisRef.current?.stop();
    else lenisRef.current?.start();
  }, [locked]);

  return useCallback((immediate: boolean) => {
    if (lenisRef.current) lenisRef.current.scrollTo(0, { immediate, force: true });
    else window.scrollTo({ top: 0, behavior: immediate ? 'instant' : 'smooth' });
  }, []);
}
