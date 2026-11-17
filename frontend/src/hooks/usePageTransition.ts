'use client';

import { usePathname, useRouter } from 'next/navigation';
import { useCallback, useEffect, useMemo, useRef } from 'react';
import type { RefObject } from 'react';
import type { TransitionApi } from '@/components/layout/page-transition/transition-context';
import { prefersReducedMotion } from './usePrefersReducedMotion';

const EASE_IN = 'cubic-bezier(.7,0,.25,1)';
const EASE_OUT = 'cubic-bezier(.6,0,.2,1)';

function wait(ms: number) {
  return new Promise<void>((resolve) => setTimeout(resolve, ms));
}

function riseBubbles(overlay: HTMLElement, count: number) {
  const travel = window.innerHeight + 380;
  Array.from(overlay.querySelectorAll<HTMLElement>('.page-transition__bubble'))
    .slice(0, count)
    .forEach((bubble) => {
      const dx = (Math.random() - 0.5) * 90;
      bubble.animate(
        [
          { opacity: 1, transform: 'translate3d(0,0,0) scale(.5)' },
          { opacity: 1, transform: `translate3d(${dx}px,${-travel}px,0) scale(1.05)` },
        ],
        {
          duration: 620 + Math.random() * 420,
          delay: Math.random() * 240,
          easing: 'cubic-bezier(.4,.05,.25,1)',
        },
      );
    });
}

function fillOf(overlay: HTMLElement) {
  return overlay.querySelector<HTMLElement>('.page-transition__fill');
}

async function coverScreen(overlay: HTMLElement) {
  const fill = fillOf(overlay);
  if (!fill) return;
  const vh = window.innerHeight;
  riseBubbles(overlay, window.innerWidth < 700 ? 22 : 42);
  await fill.animate(
    [
      { transform: `translateY(${vh + 140}px)`, borderRadius: '50% 50% 0 0 / 180px 180px 0 0' },
      { transform: 'translateY(0)', borderRadius: '50% 50% 0 0 / 0 0 0 0' },
    ],
    { duration: 420, easing: EASE_IN, fill: 'forwards' },
  ).finished;
}

async function uncoverScreen(overlay: HTMLElement) {
  const fill = fillOf(overlay);
  if (!fill) return;
  const vh = window.innerHeight;
  await fill.animate(
    [
      { transform: 'translateY(0)', borderRadius: '0 0 50% 50% / 0 0 0 0' },
      { transform: `translateY(${-(vh + 340)}px)`, borderRadius: '0 0 50% 50% / 0 0 200px 200px' },
    ],
    { duration: 480, easing: EASE_OUT, fill: 'forwards' },
  ).finished;
  fill.getAnimations().forEach((animation) => animation.cancel());
}

export function usePageTransition(
  overlayRef: RefObject<HTMLElement | null>,
  scrollToTop: (immediate: boolean) => void,
): TransitionApi {
  const router = useRouter();
  const pathname = usePathname();
  const busy = useRef(false);
  const routeResolver = useRef<(() => void) | null>(null);

  useEffect(() => {
    routeResolver.current?.();
    routeResolver.current = null;
  }, [pathname]);

  const navigate = useCallback(
    async (href: string) => {
      const overlay = overlayRef.current;
      if (href === pathname) {
        scrollToTop(false);
        return;
      }
      if (!overlay || busy.current || prefersReducedMotion()) {
        router.push(href);
        return;
      }
      busy.current = true;
      const routeChanged = new Promise<void>((resolve) => {
        routeResolver.current = resolve;
      });
      await coverScreen(overlay);
      router.push(href, { scroll: false });
      await Promise.race([routeChanged, wait(2500)]);
      scrollToTop(true);
      await wait(90);
      await uncoverScreen(overlay);
      busy.current = false;
    },
    [overlayRef, pathname, router, scrollToTop],
  );

  const burst = useCallback(() => {
    if (overlayRef.current && !prefersReducedMotion()) riseBubbles(overlayRef.current, 30);
  }, [overlayRef]);

  return useMemo(
    () => ({ navigate: (href: string) => void navigate(href), burst }),
    [navigate, burst],
  );
}
