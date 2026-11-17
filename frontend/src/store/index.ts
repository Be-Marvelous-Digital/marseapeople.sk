import { configureStore } from '@reduxjs/toolkit';
import { useDispatch, useSelector } from 'react-redux';
import { bookingSlice } from './slices/booking.slice';
import { consentSlice } from './slices/consent.slice';
import { lightboxSlice } from './slices/lightbox.slice';

export function makeStore() {
  return configureStore({
    reducer: {
      booking: bookingSlice.reducer,
      consent: consentSlice.reducer,
      lightbox: lightboxSlice.reducer,
    },
  });
}

export type AppStore = ReturnType<typeof makeStore>;
export type RootState = ReturnType<AppStore['getState']>;
export type AppDispatch = AppStore['dispatch'];

export const useAppDispatch = useDispatch.withTypes<AppDispatch>();
export const useAppSelector = useSelector.withTypes<RootState>();
