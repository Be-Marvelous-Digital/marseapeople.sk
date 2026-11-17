'use client';

import { useEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { BookingDrawer } from '@/components/booking/booking-drawer/booking-drawer';
import { Lightbox } from '@/components/ui/lightbox/lightbox';
import { usePageTransition } from '@/hooks/usePageTransition';
import { useRevealOnScroll } from '@/hooks/useRevealOnScroll';
import { useSmoothScroll } from '@/hooks/useSmoothScroll';
import { useAppSelector } from '@/store';
import { DepthMeter } from '../depth-meter/depth-meter';
import { PageTransition } from '../page-transition/page-transition';
import { TransitionContext } from '../page-transition/transition-context';
import { SiteHeader } from '../site-header/site-header';

const INTRO_MS = 2000;

interface SiteShellProps {
  children: ReactNode;
  footer: ReactNode;
}

export const SiteShell = ({ children, footer }: SiteShellProps) => {
  const rootRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const [intro, setIntro] = useState(true);
  const bookingOpen = useAppSelector((state) => state.booking.open);
  const lightboxOpen = useAppSelector((state) => state.lightbox.index >= 0);
  const scrollToTop = useSmoothScroll(bookingOpen || lightboxOpen);
  const transition = usePageTransition(overlayRef, scrollToTop);

  useRevealOnScroll(rootRef);

  useEffect(() => {
    const timer = setTimeout(() => setIntro(false), INTRO_MS);
    return () => clearTimeout(timer);
  }, []);

  return (
    <TransitionContext.Provider value={transition}>
      <div ref={rootRef}>
        <a className="visually-hidden" href="#obsah">
          Preskočiť na obsah
        </a>
        <SiteHeader />
        <DepthMeter />
        <div id="obsah">{children}</div>
        {footer}
      </div>
      <BookingDrawer />
      <Lightbox />
      <PageTransition overlayRef={overlayRef} intro={intro} />
    </TransitionContext.Provider>
  );
};
