import React, { useId } from 'react';
import ClassNames from 'classnames';
import FormGroup from '../form-group/FormGroup';
import Hint from '../hint/Hint';
import Icon from '../icon/Icon';

export interface ToggleOption {
  value?: string | number;
  label?: React.ReactNode;
  icon?: string;
  disabled?: boolean;
  className?: string;
}

export interface ToggleProps extends Omit<React.HTMLAttributes<HTMLUListElement>, 'onChange'> {
  className?: string;
  id?: string;
  options?: (ToggleOption | string | number)[];
  value?: string | number;
  defaultValue?: string | number;
  onChange?: (value: string | number) => void;
  name?: string;
  label?: React.ReactNode;
  labelClassName?: string;
  screenReaderOnlyLabel?: boolean;
  hint?: string;
  ariaLabel?: string;
  variant?: 'text' | 'icon';
  disabled?: boolean;
  required?: boolean;
  formGroup?: boolean;
  formGroupClassName?: string;
}

export default function Toggle({
  options = [],
  value,
  defaultValue,
  onChange,
  name,
  id,
  label,
  labelClassName,
  screenReaderOnlyLabel = false,
  hint,
  ariaLabel,
  variant = 'text',
  disabled = false,
  required = false,
  formGroup = true,
  formGroupClassName,
  className,
  'aria-label': nativeAriaLabel,
  'aria-labelledby': labelledBy,
  'aria-describedby': describedBy,
  ...props
}: ToggleProps) {
  const instanceId = useId();
  const groupId = id || `toggle-${instanceId}`;
  const groupName = name || groupId;
  const labelId =
    label != null && typeof label !== 'boolean' && label !== '' ? `${groupId}-label` : undefined;
  const hintId = hint ? `${groupId}-hint` : undefined;
  const accessibleLabelId = labelId ?? labelledBy;
  const controlled = value !== undefined;
  const group = (
    <ul
      {...props}
      id={groupId}
      className={ClassNames(
        'usx-toggle',
        'usa-button-group',
        variant === 'icon' && 'usx-toggle--icon',
        className
      )}
      role="radiogroup"
      aria-labelledby={accessibleLabelId}
      aria-label={
        accessibleLabelId ? undefined : ariaLabel || nativeAriaLabel || name || 'Choose an option'
      }
      aria-describedby={[hintId, describedBy].filter(Boolean).join(' ') || undefined}
      aria-disabled={disabled || undefined}
      aria-required={required || undefined}
    >
      {options.map((option, index) => {
        const opt = typeof option === 'object' ? option : { value: option, label: option };
        const optionValue =
          opt.value ??
          (typeof opt.label === 'string' || typeof opt.label === 'number' ? opt.label : index);
        const optionLabel = opt.label ?? String(optionValue);
        const inputId = `${groupId}-option-${index}`;
        const iconOnly = variant === 'icon' && Boolean(opt.icon);
        return (
          <li key={inputId} className={ClassNames('usa-button-group__item', opt.className)} role="presentation">
            <input
              className="usx-toggle__input"
              type="radio"
              id={inputId}
              name={groupName}
              value={optionValue}
              {...(controlled
                ? { checked: value === optionValue }
                : { defaultChecked: defaultValue === optionValue })}
              disabled={disabled || opt.disabled}
              required={required}
              onChange={(event) => {
                if (event.target.checked) onChange?.(optionValue);
              }}
            />
            <label
              htmlFor={inputId}
              className="usa-button usx-button usa-button--primary usx-toggle__button"
              aria-disabled={disabled || opt.disabled || undefined}
              title={
                iconOnly && (typeof optionLabel === 'string' || typeof optionLabel === 'number')
                  ? String(optionLabel)
                  : undefined
              }
            >
              {opt.icon && <Icon name={opt.icon} className="usx-toggle__icon" aria-hidden="true" />}
              <span className={iconOnly ? 'usa-sr-only' : undefined}>
                {optionLabel}
              </span>
            </label>
          </li>
        );
      })}
    </ul>
  );

  const content = (
    <>
      {labelId && (
        <div
          id={labelId}
          className={ClassNames('usa-label', 'usx-label', screenReaderOnlyLabel && 'usa-sr-only', labelClassName)}
        >
          {label}
        </div>
      )}
      {hint && <Hint id={hintId}>{hint}</Hint>}
      {group}
    </>
  );

  return formGroup ? <FormGroup className={formGroupClassName}>{content}</FormGroup> : content;
}
