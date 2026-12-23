import React, { InputHTMLAttributes, ReactNode } from 'react';
import ClassNames from 'classnames';
import Label from '../label/Label';
import Hint from '../hint/Hint';
import ErrorMessage from '../error-message/ErrorMessage';
import FormGroup from '../form-group/FormGroup';

export interface InputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size'> {
  label?: ReactNode;
  id: string;
  value?: InputHTMLAttributes<HTMLInputElement>['value'];
  defaultValue?: InputHTMLAttributes<HTMLInputElement>['defaultValue'];
  placeholder?: string;
  error?: string | boolean;
  success?: string | boolean;
  disabled?: boolean;
  hint?: string;
  required?: boolean;
  screenReaderOnlyLabel?: boolean;
  labelClassName?: string;
  formGroup?: boolean;
  formGroupClassName?: string;
  className?: string;
}

export default function Input({
  label,
  id,
  placeholder = '',
  error,
  success,
  disabled,
  hint = '',
  required = false,
  screenReaderOnlyLabel = false,
  labelClassName,
  formGroup = true,
  formGroupClassName,
  className = '',
  value,
  defaultValue,
  ...props
}: InputProps) {
  const inputId = id;
  const hintId = hint ? `${inputId}-hint` : undefined;

  const hasError = !!error;
  const hasSuccess = !!success;

  const inputClasses = 'usa-input usx-input';
  const inputErrorClasses = 'usa-input--error';
  const inputSuccessClasses = 'usa-input--success';

  const combinedInputClasses = ClassNames(
    inputClasses,
    hasError ? inputErrorClasses : hasSuccess ? inputSuccessClasses : null,
    className,
  );

  const describedByParts: string[] = [];
  if (hintId) describedByParts.push(hintId);
  if (hasError && typeof error === 'string') describedByParts.push(`${inputId}-error`);

  const inputProps = {
    id: inputId,
    className: combinedInputClasses,
    placeholder,
    disabled,
    required,
    'aria-describedby': describedByParts.length ? describedByParts.join(' ') : undefined,
    'aria-invalid': hasError ? true : undefined,
    ...(value != null ? { value } : { defaultValue }),
    ...props,
  };

  const content = (
    <>
      {label && (
        <Label htmlFor={inputId} screenReaderOnly={screenReaderOnlyLabel} className={labelClassName} required={required} error={hasError}>
          {label}
        </Label>
      )}
      {hint && <Hint id={hintId}>{hint}</Hint>}
      {hasError && typeof error === 'string' && (
        <ErrorMessage id={`${inputId}-error`}>{error}</ErrorMessage>
      )}
      <input {...inputProps} />
    </>
  );

  return formGroup ? (
    <FormGroup error={hasError} className={formGroupClassName}>{content}</FormGroup>
  ) : (
    content
  );
}
