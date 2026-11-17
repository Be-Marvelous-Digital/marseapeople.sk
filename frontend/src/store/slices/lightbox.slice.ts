import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';

export interface LightboxState {
  images: string[];
  index: number;
}

const initialState: LightboxState = { images: [], index: -1 };

export const lightboxSlice = createSlice({
  name: 'lightbox',
  initialState,
  reducers: {
    openLightbox(state, { payload }: PayloadAction<LightboxState>) {
      state.images = payload.images;
      state.index = payload.index;
    },
    closeLightbox(state) {
      state.index = -1;
    },
    stepLightbox(state, { payload }: PayloadAction<number>) {
      const count = state.images.length;
      if (count) state.index = (state.index + payload + count) % count;
    },
  },
});

export const { openLightbox, closeLightbox, stepLightbox } = lightboxSlice.actions;
