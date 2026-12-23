import React, { HTMLAttributes, ReactNode } from 'react';
import ClassNames from 'classnames';

// _{{kebab}}.scss is included by the USX Sass entry point.
export interface {{Name}}Props extends HTMLAttributes<HTMLDivElement> {
  children?: ReactNode;
  className?: string;
}

export default function {{Name}}({ children = null, className = '', ...props }: {{Name}}Props) {
  const classes = ClassNames('usx-{{kebab}}', className);
  return (
    <div className={classes} {...props}>
      {children || '{{Name}}'}
    </div>
  );
}
