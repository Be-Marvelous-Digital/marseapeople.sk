import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import { DEFAULT_SPORT_ID } from '@/content/sports';

export type BookingStep = 0 | 1;

export interface BookingTopic {
  name: string;
  priceCents: number | null;
  perPerson: boolean;
}

export interface BookingState {
  open: boolean;
  sent: boolean;
  step: BookingStep;
  sportId: string;
  programIndex: number;
  topic: BookingTopic | null;
  people: number;
  name: string;
  email: string;
  phone: string;
  note: string;
}

export interface OpenBookingOptions {
  sportId?: string;
  step?: BookingStep;
  programIndex?: number;
  topic?: BookingTopic;
  note?: string;
}

export type BookingContactField = 'name' | 'email' | 'phone' | 'note';

const initialState: BookingState = {
  open: false,
  sent: false,
  step: 0,
  sportId: DEFAULT_SPORT_ID,
  programIndex: 0,
  topic: null,
  people: 1,
  name: '',
  email: '',
  phone: '',
  note: '',
};

const MAX_PEOPLE = 12;

export const bookingSlice = createSlice({
  name: 'booking',
  initialState,
  reducers: {
    openBooking(state, { payload }: PayloadAction<OpenBookingOptions>) {
      const sportId = payload.sportId ?? state.sportId;
      state.programIndex =
        payload.programIndex ?? (sportId === state.sportId ? state.programIndex : 0);
      state.sportId = sportId;
      state.step = payload.topic ? 1 : (payload.step ?? (payload.sportId ? 1 : 0));
      state.note = payload.note ?? (payload.topic || state.topic ? '' : state.note);
      state.topic = payload.topic ?? null;
      state.sent = false;
      state.open = true;
    },
    closeBooking(state) {
      state.open = false;
    },
    selectSport(state, { payload }: PayloadAction<string>) {
      state.sportId = payload;
      state.programIndex = 0;
    },
    selectProgram(state, { payload }: PayloadAction<number>) {
      state.programIndex = payload;
    },
    changePeople(state, { payload }: PayloadAction<number>) {
      state.people = Math.min(MAX_PEOPLE, Math.max(1, state.people + payload));
    },
    setContactField(
      state,
      { payload }: PayloadAction<{ field: BookingContactField; value: string }>,
    ) {
      state[payload.field] = payload.value;
    },
    goToStep(state, { payload }: PayloadAction<BookingStep>) {
      state.step = payload;
    },
    markSent(state) {
      state.sent = true;
    },
  },
});

export const {
  openBooking,
  closeBooking,
  selectSport,
  selectProgram,
  changePeople,
  setContactField,
  goToStep,
  markSent,
} = bookingSlice.actions;
