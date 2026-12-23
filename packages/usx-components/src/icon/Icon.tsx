import React from 'react';
import { getAssetUrl as assetUrl } from '../../../usx-react/src/assets';
import ClassNames from 'classnames';

export interface IconProps extends React.SVGProps<SVGSVGElement> {
  name: string;
  source?: 'uswds' | 'usx';
  size?: number;
  color?: string;
  alt?: string;
  staticBaseUrl?: string;
  staticUrlPrefix?: string;
  className?: string;
}

/**
 * Icon component for displaying SVG icons from a sprite.
 */
export default function Icon({
  name,
  source = 'uswds',
  size,
  color,
  alt,
  staticBaseUrl,
  staticUrlPrefix,
  className = '',
  ...props
}: IconProps) {
  const spritePrefix = staticUrlPrefix ?? assetUrl(`img/${source === 'usx' ? 'usx-sprite.svg' : 'sprite.svg'}#`, staticBaseUrl);
  const classes = ClassNames(
    'usa-icon',
    'usx-icon',
    size ? (size === 1 ? 'usx-icon--size-1' : 'usa-icon--size-' + size) : '',
    color ? 'text-' + color : '',
    className
  );

  return (
    <svg
      className={classes}
      aria-hidden={alt ? undefined : 'true'}
      aria-label={alt || undefined}
      focusable="false"
      role="img"
      {...props}
    >
      <use href={spritePrefix + name} />
    </svg>
  );
}
