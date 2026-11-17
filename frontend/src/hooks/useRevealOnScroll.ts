'use client';

import { useEffect } from 'react';
import type { RefObject } from 'react';
import { prefersReducedMotion } from './usePrefersReducedMotion';

const KEYFRAMES: Keyframe[] = [
  { opacity: 0, transform: 'translateY(2.125rem)' },
  { opacity: 1, transform: 'none' },
];

export function useRevealOnScroll(rootRef: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const root = rootRef.current;
    if (!root || prefersReducedMotion()) return;
    const animations = new Map<Element, Animation>();

    const observer = new IntersectionObserver(
      (entries) =>
        entries
          .filter((entry) => entry.isIntersecting)
          .forEach((entry) => {
            animations.get(entry.target)?.play();
            observer.unobserve(entry.target);
          }),
      { rootMargin: '0px 0px -6% 0px' },
    );

    const prepare = () =>
      Array.from(root.querySelectorAll<HTMLElement>('[data-reveal]'))
        .filter((element) => !animations.has(element))
        .forEach((element) => {
          const animation = element.animate(KEYFRAMES, {
            duration: 950,
            delay: Number(element.dataset.reveal ?? 0),
            easing: 'cubic-bezier(.2,.7,.2,1)',
            fill: 'both',
          });
          animation.pause();
          animations.set(element, animation);
          observer.observe(element);
        });

    prepare();
    const mutations = new MutationObserver(prepare);
    mutations.observe(root, { childList: true, subtree: true });
    return () => {
      mutations.disconnect();
      observer.disconnect();
      animations.forEach((animation) => animation.cancel());
    };
  }, [rootRef]);
}
