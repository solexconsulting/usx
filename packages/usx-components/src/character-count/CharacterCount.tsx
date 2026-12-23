import React from 'react';
import ClassNames from 'classnames';
import Input from '../input/Input';
import TextArea from '../text-area/TextArea';

export interface CharacterCountProps {
  extraAttributes?: Record<string, unknown>;
  id: string;
  label?: React.ReactNode;
  labelClassName?: string;
  max: number;
  hint?: string;
  error?: string | boolean | null;
  success?: string | boolean | null;
  disabled?: boolean;
  required?: boolean;
  screenReaderOnlyLabel?: boolean;
  placeholder?: string;
  value?: string;
  defaultValue?: string;
  textArea?: boolean;
  className?: string;
  [key: string]: unknown;
}

// Enhanced by @uswds/uswds/js/usa-character-count at runtime (call ONLY
// characterCount.init() in the consuming app/story, never .on()/.off() — see
// Combobox.tsx for why). That script moves the field's `maxlength` attribute
// to `data-maxlength`, hides this fallback message, and creates/updates the
// live status text and error state itself — React only renders the
// pre-enhancement markup the twig contract expects.
export default function CharacterCount({
  id,
  label = null,
  labelClassName,
  max,
  hint = undefined,
  error = null,
  success = null,
  disabled = false,
  required = false,
  screenReaderOnlyLabel = false,
  placeholder = '',
  textArea = false,
  className = '',
  extraAttributes,
  value,
  defaultValue = '',
  ...props
}: CharacterCountProps) {
  const fieldId = id;
  const infoId = `${fieldId}-info`;
  const hintId = hint ? `${fieldId}-hint` : undefined;
  const errorId = error ? `${fieldId}-error` : undefined;

  const outerClasses = ClassNames('usa-character-count', 'usx-character-count', className);

  const fieldProps = {
    id: fieldId,
    label,
    labelClassName,
    hint: hint ?? undefined,
    required,
    screenReaderOnlyLabel,
    placeholder,
    disabled,
    error: error ?? undefined,
    success: error ? undefined : (success ?? undefined),
    maxLength: max,
    formGroup: true,
    className: 'usa-character-count__field',
    'aria-describedby': [infoId, hintId, errorId].filter(Boolean).join(' '),
    ...props,
    value,
    ...extraAttributes,
    defaultValue,
  };

  return (
    <div className={outerClasses}>
      {textArea ? <TextArea {...fieldProps} /> : <Input {...fieldProps} />}
      <span id={infoId} className="usa-character-count__message">
        You can enter up to {max} characters
      </span>
    </div>
  );
}
