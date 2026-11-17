import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import type { ConsentChoices, StoredConsent } from '@/helpers/consent';

export type ConsentView = 'intro' | 'settings';

export interface ConsentState {
  hydrated: boolean;
  decided: boolean;
  open: boolean;
  view: ConsentView;
  choices: ConsentChoices;
}

const initialState: ConsentState = {
  hydrated: false,
  decided: false,
  open: false,
  view: 'intro',
  choices: { analytics: false, marketing: false },
};

export const consentSlice = createSlice({
  name: 'consent',
  initialState,
  reducers: {
    hydrateConsent(state, { payload }: PayloadAction<StoredConsent | null>) {
      state.hydrated = true;
      state.decided = payload !== null;
      state.open = payload === null;
      state.choices = payload?.choices ?? initialState.choices;
    },
    saveConsent(state, { payload }: PayloadAction<ConsentChoices>) {
      state.decided = true;
      state.open = false;
      state.choices = payload;
    },
    openConsent(state) {
      state.open = true;
      state.view = 'settings';
    },
    showConsentView(state, { payload }: PayloadAction<ConsentView>) {
      state.view = payload;
    },
  },
});

export const { hydrateConsent, saveConsent, openConsent, showConsentView } = consentSlice.actions;
