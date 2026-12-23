import React from 'react';
import ClassNames from 'classnames';
import Details, { type DetailsProps } from '../details/Details';
import Link, { type LinkProps } from '../link/Link';

export type TreeLinkItem = Omit<LinkProps, 'children' | 'href' | 'type'> & {
  type: 'link';
  href: string;
  text: string;
};

/** A Details whose content is a nested Tree. */
export type TreeBranchItem = Omit<DetailsProps, 'children' | 'textAs'> & {
  type: 'details';
  items: TreeItem[];
  text?: never;
};

/** A Details whose content is a paragraph of text. */
export type TreeDetailsItem = Omit<DetailsProps, 'children'> & {
  type: 'details';
  text: string;
  items?: never;
};

export type TreeTextItem = {
  type: 'text';
  text: string;
};

export type TreeItem = TreeLinkItem | TreeBranchItem | TreeDetailsItem | TreeTextItem;
export type TreeVariant = 'default' | 'padded';

export interface TreeProps extends Omit<React.HTMLAttributes<HTMLUListElement>, 'children'> {
  /** Each item sets `type` to "link", "details", or "text". */
  items: TreeItem[];
  /** Default preserves Details styling; padded adds row spacing and alignment. */
  variant?: TreeVariant;
  children?: never;
}

/** A semantic nested list built from Link and Details items. */
export default function Tree({ items, variant = 'default', className, ...props }: TreeProps) {
  const treeClassNames = ClassNames(
    'usx-tree',
    { [`usx-tree--${variant}`]: variant !== 'default' },
    className
  );

  return (
    <ul {...props} className={treeClassNames}>
      {items.map((item, index) => {
        switch (item.type) {
          case 'link': {
            const { type, text, ...linkProps } = item;
            return (
              <li key={index}>
                <Link {...linkProps}>{text}</Link>
              </li>
            );
          }
          case 'details': {
            const { type, items: nestedItems, text, className: detailsClassName, ...detailsProps } = item;
            return (
              <li key={index}>
                {nestedItems ? (
                  <Details
                    {...detailsProps}
                    className={ClassNames('usx-tree__branch', detailsClassName)}
                    textAs="div"
                  >
                    <Tree items={nestedItems} variant={variant} />
                  </Details>
                ) : (
                  <Details {...detailsProps} className={detailsClassName}>{text}</Details>
                )}
              </li>
            );
          }
          case 'text':
            return (
              <li key={index}>
                <span className="usx-tree__label">{item.text}</span>
              </li>
            );
          default:
            return null;
        }
      })}
    </ul>
  );
}
