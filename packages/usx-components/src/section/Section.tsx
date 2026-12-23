import React from 'react';
import ClassNames from 'classnames';
import ButtonGroup, { type ButtonGroupProps } from '../button-group/ButtonGroup';

export interface SectionProps extends Omit<React.HTMLAttributes<HTMLElement>, 'content'> {
  title?: string;
  headingAs?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';
  buttonGroupProps?: ButtonGroupProps;
  actionsAlign?: 'start' | 'center' | 'end';
  children?: React.ReactNode;
  className?: string;
  id?: string;
  style?: React.CSSProperties;
}

const Section: React.FC<SectionProps> = ({
  title = '',
  headingAs = 'h2',
  buttonGroupProps = undefined,
  actionsAlign = 'start',
  children = null,
  className = '',
  ...props
}) => {
  const classes = ClassNames('usx-section', className);
  const Heading = ['h1', 'h2', 'h3', 'h4', 'h5', 'h6'].includes(headingAs) ? headingAs : 'h2';
  const heading = title ? <Heading className="usx-section__title">{title}</Heading> : null;

  return (
    <section className={classes} {...props}>
      {buttonGroupProps?.buttonProps?.length ? (
        <div className="usx-section__header">
          {heading}
          <ButtonGroup {...buttonGroupProps} className={ClassNames(buttonGroupProps?.className, `flex-align-self-${actionsAlign}`)} />
        </div>
      ) : heading}
      <div className="usx-section__content">{children}</div>
    </section>
  );
};

export default Section;
