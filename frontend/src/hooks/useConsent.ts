'use client';

import { useCallback, useEffect } from 'react';
import { CONSENT_STORAGE_KEY } from '@/content/consent';
import type { ConsentCategory } from '@/content/consent';
import { createStoredConsent, parseStoredConsent } from '@/helpers/consent';
import type { ConsentChoices } from '@/helpers/consent';
import { useAppDispatch, useAppSelector } from '@/store';
import { hydrateConsent, saveConsent } from '@/store/slices/consent.slice';

function readStorage(): string | null {
  try {
    return window.localStorage.getItem(CONSENT_STORAGE_KEY);
  } catch {
    return null;
  }
}

function writeStorage(value: string) {
  try {
    window.localStorage.setItem(CONSENT_STORAGE_KEY, value);
  } catch {
    // storage blocked: the choice still applies for this visit
  }
}

export function useConsentPersistence() {
  const dispatch = useAppDispatch();

  useEffect(() => {
    dispatch(hydrateConsent(parseStoredConsent(readStorage(), new Date())));
  }, [dispatch]);

  return useCallback(
    (choices: ConsentChoices) => {
      writeStorage(JSON.stringify(createStoredConsent(choices, new Date())));
      dispatch(saveConsent(choices));
    },
    [dispatch],
  );
}

export function useConsentGranted(category: ConsentCategory): boolean {
  return useAppSelector((root) => root.consent.decided && root.consent.choices[category]);
}
