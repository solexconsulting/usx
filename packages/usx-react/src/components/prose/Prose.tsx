import React from 'react';

export interface ProseProps extends React.HTMLAttributes<HTMLElement> {
  children?: React.ReactNode;
  className?: string;
  as?: 'div' | 'article' | 'section' | 'main';
}

const validElements = ['div', 'article', 'section', 'main'] as const;

const Prose: React.FC<ProseProps> = ({
  as = 'div',
  children,
  className = '',
  ...props
}) => {
  const Element = validElements.includes(as) ? as : 'div';

  return (
    <Element
      className={`usa-prose usx-prose ${className}`}
      {...props}
    >
      {children}
    </Element>
  );
};

export default Prose;
