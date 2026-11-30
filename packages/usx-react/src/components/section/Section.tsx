import React from 'react';
import ClassNames from 'classnames';

export interface SectionProps extends Omit<React.HTMLAttributes<HTMLElement>, 'content'> {
  title?: string;
  headingAs?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';
  children?: React.ReactNode;
  className?: string;
  id?: string;
  style?: React.CSSProperties;
}

const Section: React.FC<SectionProps> = ({
  title = '',
  headingAs = 'h2',
  children = null,
  className = '',
  ...props
}) => {
  const classes = ClassNames('usx-section', className);
  const Heading = ['h1', 'h2', 'h3', 'h4', 'h5', 'h6'].includes(headingAs) ? headingAs : 'h2';

  return (
    <section className={classes} {...props}>
      {title ? <Heading className="usx-section__title">{title}</Heading> : null}
      <div className="usx-section__content">{children}</div>
    </section>
  );
};

export default Section;
