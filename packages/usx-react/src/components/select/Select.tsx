// import React from 'react';
import { ReactNode, SelectHTMLAttributes } from 'react';
import ClassNames from 'classnames';
import Label from '../label/Label';
import Hint from '../hint/Hint';
import ErrorMessage from '../error-message/ErrorMessage';
import FormGroup from '../form-group/FormGroup';

export interface SelectOption {
  value: string;
  label: string;
}

export interface SelectProps extends Omit<SelectHTMLAttributes<HTMLSelectElement>, 'size'> {
  label?: ReactNode;
  labelClassName?: string;
  screenReaderOnlyLabel?: boolean;
  id?: string;
  name?: string;
  options?: SelectOption[];
  defaultValue?: string;
  value?: string;
  placeholder?: string | boolean;
  error?: string;
  success?: string;
  hint?: string;
  disabled?: boolean;
  required?: boolean;
  formGroup?: boolean;
  formGroupClassName?: string;
  className?: string;
}

export default function Select({
  label,
  labelClassName,
  screenReaderOnlyLabel = false,
  id,
  name,
  options = [],
  defaultValue,
  value,
  placeholder = 'Select an option',
  error,
  success,
  hint,
  disabled = false,
  required = false,
  formGroup = true,
  formGroupClassName,
  className = '',
  ...props
}: SelectProps) {
  const selectId = id || `select-${Math.random().toString(36).substr(2, 9)}`;
  const hintId = hint ? `${selectId}-hint` : undefined;
  const errorId = `${selectId}-error`;

  const hasError = !!error;
  const hasSuccess = !!success;
  const hasPlaceholder = placeholder !== false;
  // Keep the required prompt selected so the browser waits for a real choice.
  const initialValue = defaultValue ?? (required && hasPlaceholder && !props.multiple ? '' : undefined);

  const selectClasses = 'usa-select usx-select';
  const selectErrorClasses = 'usa-input--error';
  const selectSuccessClasses = 'usa-input--success';

  const combinedSelectClasses = ClassNames(
    selectClasses,
    hasError && selectErrorClasses,
    hasSuccess && selectSuccessClasses,
    className,
  );

  const describedByParts: string[] = [];
  if (hintId) describedByParts.push(hintId);
  if (hasError) describedByParts.push(errorId);

  const selectProps = {
    id: selectId,
    name,
    className: combinedSelectClasses,
    disabled,
    required: required || undefined,
    ...(value != null ? { value } : { defaultValue: initialValue }),
    'aria-describedby': describedByParts.length ? describedByParts.join(' ') : undefined,
    'aria-invalid': hasError ? true : undefined,
    ...props,
  };

  const content = (
    <>
      {label && (
        <Label htmlFor={selectId} required={required} error={hasError} className={labelClassName} screenReaderOnly={screenReaderOnlyLabel}>
          {label}
        </Label>
      )}
      {hint && <Hint id={hintId}>{hint}</Hint>}
      {hasError && <ErrorMessage id={errorId}>{error}</ErrorMessage>}
      <select {...selectProps}>
        {hasPlaceholder && (
          <option value="" disabled={required} hidden={required}>
            {typeof placeholder === 'string' ? placeholder : 'Select an option'}
          </option>
        )}
        {options.map((option, index) => (
          <option key={index} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      {hasSuccess && (
        <span className="usa-success-message">
          {success}
        </span>
      )}
    </>
  );

  return formGroup ? (
    <FormGroup error={hasError} className={formGroupClassName}>{content}</FormGroup>
  ) : (
    content
  );
}
