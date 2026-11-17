'use client';

import type { ReactNode } from 'react';
import { useAppDispatch } from '@/store';
import { openConsent } from '@/store/slices/consent.slice';

interface ConsentSettingsButtonProps {
  className?: string;
  children: ReactNode;
}

export const ConsentSettingsButton = ({ className, children }: ConsentSettingsButtonProps) => {
  const dispatch = useAppDispatch();
  return (
    <button type="button" className={className} onClick={() => dispatch(openConsent())}>
      {children}
    </button>
  );
};
