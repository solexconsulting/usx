import React from 'react';

import classNames from 'classnames';
import Label from '../label/Label';
import Hint from '../hint/Hint';
import ErrorMessage from '../error-message/ErrorMessage';
import FormGroup from '../form-group/FormGroup';

export interface TimePickerProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'defaultValue' | 'step'> {
  id: string;
  extraAttributes?: Record<string, unknown>;
  label?: React.ReactNode;
  labelClassName?: string;
  screenReaderOnlyLabel?: boolean;
  hint?: React.ReactNode;
  error?: React.ReactNode;
  ariaDisabled?: boolean;
  defaultValue?: string | null;
  value?: string;
  minTime?: string | null;
  maxTime?: string | null;
  step?: string | number | null;
  formGroup?: boolean;
  formGroupClassName?: string;
}

export default function TimePicker({
  id,
  name,
  label = null,
  labelClassName,
  screenReaderOnlyLabel = false,
  hint = null,
  error = null,
  disabled = false,
  ariaDisabled = false,
  required = false,
  defaultValue = null,
  value,
  minTime = null,
  maxTime = null,
  step = null,
  formGroup = true,
  formGroupClassName,
  className = '',
  extraAttributes,
  ...props
}: TimePickerProps) {
  const labelId = `${id}-label`;
  const hintId = hint ? `${id}-hint` : undefined;
  const errorId = error ? `${id}-error` : undefined;
  const describedBy = [label ? labelId : undefined, hintId, errorId].filter(Boolean).join(' ') || undefined;

  const containerClasses = classNames(
    'usa-time-picker',
    'usx-time-picker',
    { 'usx-combo-box--error': !!error },
    className
  );

  const inputClasses = classNames(
    'usa-input',
    'usx-input',
    { 'usa-input--error': !!error }
  );

  const content = (
    <>
      {label && (
        <Label id={labelId} htmlFor={id} required={required} error={!!error} className={labelClassName} screenReaderOnly={screenReaderOnlyLabel}>
          {label}
        </Label>
      )}
      {hint && <Hint id={hintId}>{hint}</Hint>}
      {error && <ErrorMessage id={errorId}>{error}</ErrorMessage>}
      <div
        {...extraAttributes}
        className={containerClasses}
        {...(minTime ? { 'data-min-time': minTime } : {})}
        {...(maxTime ? { 'data-max-time': maxTime } : {})}
        {...(step ? { 'data-step': step } : {})}
      >
        <input
          className={inputClasses}
          id={id}
          name={name || id}
          type="text"
          aria-describedby={describedBy}
          {...(value !== undefined ? { value } : { defaultValue: defaultValue || undefined })}
          disabled={disabled}
          aria-disabled={!disabled && ariaDisabled ? 'true' : undefined}
          required={required}
          {...props}
        />
      </div>
    </>
  );

  return formGroup ? <FormGroup error={!!error} className={formGroupClassName}>{content}</FormGroup> : content;
}
