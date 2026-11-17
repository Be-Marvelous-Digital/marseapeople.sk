'use client';

import { createContext, useContext } from 'react';

export interface TransitionApi {
  navigate: (href: string) => void;
  burst: () => void;
}

export const TransitionContext = createContext<TransitionApi | null>(null);

export function useTransitionApi(): TransitionApi | null {
  return useContext(TransitionContext);
}
