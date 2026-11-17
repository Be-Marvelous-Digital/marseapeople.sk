'use client';

import type { ReactNode } from 'react';
import { useAppDispatch } from '@/store';
import { openBooking } from '@/store/slices/booking.slice';
import type { OpenBookingOptions } from '@/store/slices/booking.slice';
import { pillClassName } from '../pill-button/pill-button.helpers';
import type { PillStyle } from '../pill-button/pill-button.helpers';
import '../pill-button/pill-button.less';

interface BookButtonProps extends PillStyle {
  options?: OpenBookingOptions;
  unstyled?: boolean;
  onOpen?: () => void;
  children: ReactNode;
}

export const BookButton = ({ options, unstyled, onOpen, children, ...style }: BookButtonProps) => {
  const dispatch = useAppDispatch();
  return (
    <button
      type="button"
      className={unstyled ? style.className : pillClassName(style)}
      onClick={() => {
        dispatch(openBooking(options ?? {}));
        onOpen?.();
      }}
    >
      {children}
    </button>
  );
};
