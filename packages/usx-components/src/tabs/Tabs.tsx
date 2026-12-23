import React from 'react';
import ClassNames from 'classnames';

export interface TabItem {
  id: string;
  label: string;
  children: React.ReactNode;
}

export interface TabsProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'children'> {
  ariaLabel: string;
  items: TabItem[];
  headingAs?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';
  overflow?: 'stack' | 'scroll';
  extraAttributes?: Record<string, unknown>;
}

export default function Tabs({ ariaLabel, items, headingAs: Heading = 'h3', overflow, className, extraAttributes, ...props }: TabsProps) {
  return (
    <div className={ClassNames('usx-tabs', className)} {...props} data-overflow={overflow === 'scroll' ? 'scroll' : undefined} {...extraAttributes}>
      <ul className="usx-tabs__list" aria-label={ariaLabel}>
        {items.map((item) => (
          <li key={item.id}>
            <a id={`${item.id}-tab`} className="usx-tabs__tab" href={`#${item.id}`}>
              {item.label}
            </a>
          </li>
        ))}
      </ul>
      <div className="usx-tabs__panels">
        {items.map((item) => (
          <section key={item.id} id={item.id} className="usx-tabs__panel">
            <Heading className="usx-tabs__panel-heading">{item.label}</Heading>
            {item.children}
          </section>
        ))}
      </div>
    </div>
  );
}
