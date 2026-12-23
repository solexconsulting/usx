import React from 'react';
import ClassNames from 'classnames';
import Summary, { type SummaryProps } from '../summary/Summary';

export interface DetailsProps {
  summaryProps?: Omit<SummaryProps, 'unstyled'>;
  textAs?: 'p' | 'div';
  children?: React.ReactNode;
  open?: boolean;
  name?: string;
  contentBorderColor?: string;
  noContentBorder?: boolean;
  className?: string;
  contentClassName?: string;
}

/** A native disclosure for optional supporting content. */
export default function Details({
  summaryProps = {},
  textAs = 'p',
  children = null,
  open = false,
  name,
  contentBorderColor = undefined,
  noContentBorder = false,
  className = '',
  contentClassName = '',
}: DetailsProps) {
  const detailsClassName = ClassNames(
    'usx-details',
    { 'usx-details--borderless': noContentBorder },
    className
  );

  const compositeContentClassName = ClassNames(
    'usx-details__content',
    { [`border-${contentBorderColor}`]: !noContentBorder && contentBorderColor },
    contentClassName
  );

  const TextTag = textAs === 'div' ? 'div' : 'p';

  return (
    <details className={detailsClassName} open={open || undefined} name={name}>
      <Summary {...summaryProps} />
      <div className={compositeContentClassName}>
        <TextTag className="usx-details__text">{children}</TextTag>
      </div>
    </details>
  );
}
