import React from 'react';
import ClassNames from 'classnames';
import Label from '../label/Label';
import Hint from '../hint/Hint';
import ErrorMessage from '../error-message/ErrorMessage';
import FormGroup from '../form-group/FormGroup';

export interface TextAreaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: React.ReactNode;
  id: string;
  placeholder?: string;
  disabled?: boolean;
  required?: boolean;
  defaultValue?: string;
  value?: string;
  hint?: string;
  screenReaderOnlyLabel?: boolean;
  labelClassName?: string;
  error?: React.ReactNode;
  success?: React.ReactNode;
  formGroup?: boolean;
  formGroupClassName?: string;
  className?: string;
}

const TextArea: React.FC<TextAreaProps> = ({
  label = null,
  id,
  placeholder = '',
  disabled = false,
  required = false,
  defaultValue = '',
  value,
  hint = null,
  screenReaderOnlyLabel = false,
  labelClassName,
  error = null,
  success = null,
  formGroup = true,
  formGroupClassName,
  className = '',
  ...props
}) => {
  const textAreaId = id;
  const hasError = !!error;
  const hasSuccess = !!success;
  const classes = ClassNames(
    'usa-textarea', 'usx-textarea',
    hasError ? 'usa-input--error' : hasSuccess ? 'usa-input--success' : null,
    className,
  );
  const hintId = hint ? `${textAreaId}-hint` : undefined;
  const describedByParts: string[] = [];
  if (hintId) describedByParts.push(hintId);
  if (hasError && typeof error === 'string') describedByParts.push(`${textAreaId}-error`);

  const content = (
    <>
      {label && (
        <Label htmlFor={textAreaId} required={required} screenReaderOnly={screenReaderOnlyLabel} className={labelClassName} error={hasError}>
          {label}
        </Label>
      )}
      {hint && <Hint id={hintId}>{hint}</Hint>}
      {hasError && typeof error === 'string' && (
        <ErrorMessage id={`${textAreaId}-error`}>{error}</ErrorMessage>
      )}
      <textarea
        id={textAreaId}
        className={classes}
        placeholder={placeholder}
        disabled={disabled}
        {...(value !== undefined ? { value } : { defaultValue })}
        {...(required ? { required: true } : {})}
        aria-describedby={describedByParts.length ? describedByParts.join(' ') : undefined}
        aria-invalid={hasError ? 'true' : undefined}
        {...props}
      />
    </>
  );
  return formGroup ? <FormGroup error={hasError} className={formGroupClassName}>{content}</FormGroup> : content;
};

export default TextArea;
