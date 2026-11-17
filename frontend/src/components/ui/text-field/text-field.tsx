'use client';

import { useId, useState } from 'react';
import type { ChangeEvent } from 'react';
import './text-field.less';

interface TextFieldProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  type?: 'text' | 'email' | 'tel';
  rows?: number;
  required?: boolean;
  maxLength?: number;
  autoComplete?: string;
  surface?: 'white' | 'paper';
  error?: string;
  showError?: boolean;
}

export const TextField = ({
  label,
  onChange,
  rows,
  surface = 'white',
  error,
  showError = false,
  ...field
}: TextFieldProps) => {
  const [touched, setTouched] = useState(false);
  const errorId = useId();
  const visibleError = error && (touched || showError) ? error : undefined;
  const handleChange = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    onChange(event.target.value);
  const className = `text-field__control text-field__control--${surface} ${visibleError ? 'text-field__control--invalid' : ''}`;
  const control = {
    className,
    onChange: handleChange,
    onBlur: () => setTouched(true),
    'aria-invalid': visibleError ? true : undefined,
    'aria-describedby': visibleError ? errorId : undefined,
    ...field,
  };

  return (
    <label className="text-field">
      {label}
      {rows ? (
        <textarea rows={rows} {...control} />
      ) : (
        <input inputMode={field.type === 'tel' ? 'tel' : undefined} {...control} />
      )}
      {visibleError && (
        <span id={errorId} className="text-field__error">
          {visibleError}
        </span>
      )}
    </label>
  );
};
