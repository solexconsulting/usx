import React from 'react';
import classNames from 'classnames';
import Label from '../label/Label';
import Hint from '../hint/Hint';
import ErrorMessage from '../error-message/ErrorMessage';
import FormGroup from '../form-group/FormGroup';

export interface DateRangePickerProps {
  extraAttributes?: Record<string, unknown>;
  startId: string;
  endId: string;
  startName?: string;
  endName?: string;
  startLabel: React.ReactNode;
  endLabel: React.ReactNode;
  labelClassName?: string;
  screenReaderOnlyLabel?: boolean;
  startHint?: React.ReactNode;
  endHint?: React.ReactNode;
  startError?: React.ReactNode;
  endError?: React.ReactNode;
  disabled?: boolean;
  required?: boolean;
  defaultStartDate?: string | null;
  defaultEndDate?: string | null;
  startDate?: string | null;
  endDate?: string | null;
  minDate?: string | null;
  maxDate?: string | null;
  className?: string;
}

export default function DateRangePicker({
  startId,
  endId,
  startName,
  endName,
  startLabel,
  endLabel,
  labelClassName,
  screenReaderOnlyLabel = false,
  startHint = 'mm/dd/yyyy',
  endHint = 'mm/dd/yyyy',
  startError = null,
  endError = null,
  disabled = false,
  required = false,
  defaultStartDate = null,
  defaultEndDate = null,
  startDate,
  endDate,
  minDate = null,
  maxDate = null,
  className = '',
  extraAttributes,
}: DateRangePickerProps) {
  const startLabelId = `${startId}-label`;
  const startHintId = startHint ? `${startId}-hint` : undefined;
  const startErrorId = startError ? `${startId}-error` : undefined;
  const startDescribedBy = [startHintId, startErrorId].filter(Boolean).join(' ') || undefined;

  const endLabelId = `${endId}-label`;
  const endHintId = endHint ? `${endId}-hint` : undefined;
  const endErrorId = endError ? `${endId}-error` : undefined;
  const endDescribedBy = [endHintId, endErrorId].filter(Boolean).join(' ') || undefined;
  const initialStartDate = startDate ?? defaultStartDate;
  const initialEndDate = endDate ?? defaultEndDate;

  return (
    <div
      {...extraAttributes}
      className={classNames('usa-date-range-picker', 'usx-date-range-picker', className)}
      {...(minDate ? { 'data-min-date': minDate } : {})}
      {...(maxDate ? { 'data-max-date': maxDate } : {})}
    >
      <FormGroup error={!!startError}>
        {startLabel && (
          <Label id={startLabelId} htmlFor={startId} required={required} error={!!startError} className={labelClassName} screenReaderOnly={screenReaderOnlyLabel}>
            {startLabel}
          </Label>
        )}
        {startHint && <Hint id={startHintId}>{startHint}</Hint>}
        {startError && <ErrorMessage id={startErrorId}>{startError}</ErrorMessage>}
        <div
          data-enhanced={extraAttributes?.['data-enhanced'] === 'true' ? 'true' : undefined}
          className="usa-date-picker usx-date-picker"
          data-default-value={initialStartDate || undefined}
        >
          <input
            className="usa-input usx-input"
            id={startId}
            name={startName || startId}
            aria-labelledby={startLabel ? startLabelId : undefined}
            aria-describedby={startDescribedBy}
            disabled={disabled}
            required={required}
          />
        </div>
      </FormGroup>

      <FormGroup error={!!endError}>
        {endLabel && (
          <Label id={endLabelId} htmlFor={endId} required={required} error={!!endError} className={labelClassName} screenReaderOnly={screenReaderOnlyLabel}>
            {endLabel}
          </Label>
        )}
        {endHint && <Hint id={endHintId}>{endHint}</Hint>}
        {endError && <ErrorMessage id={endErrorId}>{endError}</ErrorMessage>}
        <div
          data-enhanced={extraAttributes?.['data-enhanced'] === 'true' ? 'true' : undefined}
          className="usa-date-picker usx-date-picker"
          data-default-value={initialEndDate || undefined}
        >
          <input
            className="usa-input usx-input"
            id={endId}
            name={endName || endId}
            aria-labelledby={endLabel ? endLabelId : undefined}
            aria-describedby={endDescribedBy}
            disabled={disabled}
            required={required}
          />
        </div>
      </FormGroup>
    </div>
  );
}

