import React from 'react';
import ClassNames from 'classnames';
import TagGroup from '../tag-group/TagGroup';
import type { TagProps } from '../tag/Tag';
import ButtonGroup, { type ButtonGroupProps } from '../button-group/ButtonGroup';

export interface PageProps extends Omit<React.HTMLAttributes<HTMLElement>, 'title' | 'content'> {
  title: Exclude<React.ReactNode, null | undefined | boolean>;
  titleId?: string;
  eyebrow?: React.ReactNode;
  subtitle?: React.ReactNode;
  subtitleAs?: 'p' | 'div';
  description?: React.ReactNode;
  descriptionAs?: 'p' | 'div';
  tagProps?: TagProps[];
  buttonGroupProps?: ButtonGroupProps;
  actionsAlign?: 'start' | 'center' | 'end';
  as?: 'main' | 'div' | 'section' | 'article';
  tabIndex?: number;
  ariaLabelledby?: string;
}

export default function Page({
  id = undefined,
  title,
  titleId = undefined,
  eyebrow = null,
  subtitle = undefined,
  subtitleAs = 'p',
  description = undefined,
  descriptionAs = 'p',
  tagProps = undefined,
  buttonGroupProps = undefined,
  actionsAlign = 'start',
  as: Element = 'main',
  children = null,
  tabIndex = undefined,
  ariaLabelledby = undefined,
  className = '',
  ...props
}: PageProps) {
  const hasSubtitle = (Boolean(subtitle) && subtitle !== true) || subtitle === 0;
  const hasDescription = (Boolean(description) && description !== true) || description === 0;
  const hasSummary = hasSubtitle || hasDescription || Boolean(tagProps?.length);
  const SubtitleTag = subtitleAs === 'div' ? 'div' : 'p';
  const DescriptionTag = descriptionAs === 'div' ? 'div' : 'p';
  const classes = ClassNames('usx-page', className);
  const hasTitle = (Boolean(title) && typeof title !== 'boolean') || title === 0;
  const hasActions = Boolean(buttonGroupProps?.buttonProps?.length);
  const heading = hasTitle ? (
    <h1 id={titleId} className="usx-page__title">
      {eyebrow && typeof eyebrow !== 'boolean' ? <span className="usx-eyebrow">{eyebrow}</span> : null}
      {title}
    </h1>
  ) : null;

  const labelledBy = ariaLabelledby || (hasTitle ? titleId : undefined);

  return (
    <Element
      id={id}
      className={classes}
      tabIndex={tabIndex}
      aria-labelledby={labelledBy}
      {...props}
    >
      {hasActions ? (
        <div className="usx-page__header">
          {heading}
          <ButtonGroup {...buttonGroupProps} className={ClassNames(buttonGroupProps?.className, `flex-align-self-${actionsAlign}`)} />
        </div>
      ) : heading}
      {hasSummary && (
        <div className="usx-page__summary">
          {hasSubtitle && <SubtitleTag className="usx-page__subtitle">{subtitle}</SubtitleTag>}
          {tagProps?.length ? <TagGroup className="usx-page__tags" tagProps={tagProps} /> : null}
          {hasDescription && <DescriptionTag className="usx-page__description">{description}</DescriptionTag>}
        </div>
      )}
      <div className="usx-page__content">{children}</div>
    </Element>
  );
}
