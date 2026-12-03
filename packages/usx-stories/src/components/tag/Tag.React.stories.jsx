import React from 'react';
import Tag from '../../../../usx-react/src/components/tag/Tag.tsx';
import Link from '../../../../usx-react/src/components/link/Link.tsx';
import config from '../../../../usx-react/src/components/tag/config.json';
import { buildArgTypes } from '../../utils/storyHelpers.jsx';

const generatedArgTypes = buildArgTypes(config.props || {});

export default {
  title: 'React/USWDS/Tag',
  component: Tag,
  tags: ['USWDS', 'autodocs'],
  argTypes: generatedArgTypes,
  excludeStories: ['storyDefs'],
};

export const storyDefs = {
  Default: config.default,
  WithIcon: {
    children: 'Success',
    icon: 'campaign',
  },
  Big: {
    children: 'Big',
    big: true,
  },
  BigWithIcon: {
    children: 'Big with icon',
    big: true,
    icon: 'campaign',
  },
  Dismissible: {
    children: 'Dismissible',
    dismissible: true,
  },
  DismissibleWithCallback: {
    children: 'Dismissible',
    dismissible: true,
    onDismiss: () => alert('Dismissed!'),
  },
  ClickableLink: {
    children: 'Browse related topics',
    href: '#related-topics',
  },
  WithTooltip: {
    children: 'Pending',
    tooltipProps: {
      label: 'Awaiting review',
      position: 'top',
      className: 'margin-right-1',
      bodyClassName: 'text-no-wrap',
    },
  },
  LinkedWithTooltip: {
    children: 'View details',
    href: '#related-topics',
    tooltipProps: { label: 'Opens related topics' },
  },
  Primary: {
    children: 'Primary',
    color: 'primary',
  },
  Secondary: {
    children: 'Secondary',
    color: 'secondary',
  },
  AccentCool: {
    children: 'Accent Cool',
    color: 'accent-cool',
  },
  Blue: {
    children: 'Blue',
    color: 'blue',
  },
  Base: {
    children: 'Base',
    color: 'base',
  },
  OutlinePrimary: {
    children: 'Primary',
    color: 'primary',
    outline: true,
  },
  OutlineSecondary: {
    children: 'Secondary',
    color: 'secondary',
    outline: true,
  },
  OutlineAccentCool: {
    children: 'Accent Cool',
    color: 'accent-cool',
    outline: true,
  },
  OutlineBlue: {
    children: 'Blue',
    color: 'blue',
    outline: true,
  },
  OutlineBase: {
    children: 'Base',
    color: 'base',
    outline: true,
  },
  Info: {
    children: 'Info',
    color: 'info',
    icon: 'info_outline',
  },
  Success: {
    children: 'Success',
    color: 'success',
    icon: 'check',
  },
  Warning: {
    children: 'Warning',
    color: 'warning',
    icon: 'warning',
  },
  Error: {
    children: 'Error',
    color: 'error',
    icon: 'error_outline',
  },
};

export const Default = {
  args: storyDefs.Default,
};

export const WithIcon = {
  name: 'With icon',
  args: storyDefs.WithIcon,
};

export const Big = {
  name: 'Big tag',
  args: storyDefs.Big,
};

export const BigWithIcon = {
  name: 'Big with icon',
  args: storyDefs.BigWithIcon,
};

export const Dismissible = {
  args: storyDefs.Dismissible,
};

export const DismissibleWithCallback = {
  name: 'Dismissible with callback',
  args: storyDefs.DismissibleWithCallback,
};

export const ClickableLink = {
  name: 'Clickable link',
  args: storyDefs.ClickableLink,
};

export const WithTooltip = { name: 'With tooltip', args: storyDefs.WithTooltip };
export const LinkedWithTooltip = { name: 'Linked with tooltip', args: storyDefs.LinkedWithTooltip };

export const LinkAsTag = {
  name: 'Link styled as a tag',
  render: () => (
    <Link
      href="#related-topics"
      className="usa-tag usx-tag usx-tag--outline usx-tag--interactive usx-no-visited"
    >
      Browse related topics
    </Link>
  ),
};

export const Primary = {
  name: 'Primary color',
  args: storyDefs.Primary,
};

export const Secondary = {
  name: 'Secondary color',
  args: storyDefs.Secondary,
};

export const AccentCool = {
  name: 'Accent Cool color',
  args: storyDefs.AccentCool,
};

export const Blue = {
  name: 'Blue color',
  args: storyDefs.Blue,
};

export const Base = {
  name: 'Base color',
  args: storyDefs.Base,
};

export const OutlinePrimary = {
  name: 'Outline style: Primary',
  args: storyDefs.OutlinePrimary,
};

export const OutlineSecondary = {
  name: 'Outline style: Secondary',
  args: storyDefs.OutlineSecondary,
};

export const OutlineAccentCool = {
  name: 'Outline style: Accent Cool',
  args: storyDefs.OutlineAccentCool,
};

export const OutlineBlue = {
  name: 'Outline style: Blue',
  args: storyDefs.OutlineBlue,
};

export const OutlineBase = {
  name: 'Outline style: Base',
  args: storyDefs.OutlineBase,
};

export const Info = {
  args: storyDefs.Info,
};

export const Success = {
  args: storyDefs.Success,
};

export const Warning = {
  args: storyDefs.Warning,
};

export const Error = {
  args: storyDefs.Error,
};
