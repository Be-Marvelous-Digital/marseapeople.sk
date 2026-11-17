import type { ButtonHTMLAttributes } from 'react';
import { pillClassName } from './pill-button.helpers';
import type { PillStyle } from './pill-button.helpers';
import './pill-button.less';

type PillButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & PillStyle;

export const PillButton = ({ variant, size, block, className, ...props }: PillButtonProps) => (
  <button type="button" className={pillClassName({ variant, size, block, className })} {...props} />
);
