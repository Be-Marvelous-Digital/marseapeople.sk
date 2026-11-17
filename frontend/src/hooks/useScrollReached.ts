'use client';

import { useEffect, useState } from 'react';
import type { RefObject } from 'react';

export function useScrollReached(
  rootRef: RefObject<HTMLElement | null>,
  selector: string,
  count: number,
): boolean[] {
  const [reached, setReached] = useState<boolean[]>(() => Array<boolean>(count).fill(false));

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const items = Array.from(root.querySelectorAll(selector));

    // An item counts as reached once its top passes 70 % of the viewport, also after it scrolls out above.
    const observer = new IntersectionObserver(
      (entries) =>
        setReached((previous) =>
          entries.reduce((next, entry) => {
            const index = items.indexOf(entry.target);
            const line = entry.rootBounds?.bottom ?? window.innerHeight * 0.7;
            const isReached = entry.boundingClientRect.top < line;
            return next.map((value, i) => (i === index ? isReached : value));
          }, previous),
        ),
      { rootMargin: '0px 0px -30% 0px' },
    );
    items.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, [rootRef, selector]);

  return reached;
}
