// import React from 'react';
import TagGroup from '../TagGroup.tsx';
import config from '../config.json';
import { buildArgTypes } from '../../../../usx-stories/src/utils/storyHelpers.jsx';

const generatedArgTypes = buildArgTypes(config.props || {});

const defaultTags = [
  { children: 'Primary', color: 'primary' },
  { children: 'Secondary', color: 'secondary' },
  { children: 'Accent Cool', color: 'accent-cool' },
  { children: 'Blue', color: 'blue' },
  { children: 'Base', color: 'base' },
];

const bigTags = defaultTags.map((t) => ({ ...t, big: true }));

export const storyDefs = {
  Default: config.default,
  Big: {
    tagProps: bigTags,
  },
  WithTooltips: {
    tagProps: [
      { children: 'Draft', color: 'warning', tooltipProps: { label: 'Not yet submitted', position: 'top' } },
      { children: 'In review', color: 'info', tooltipProps: { label: 'Review in progress', position: 'bottom' } },
      { children: 'Approved', color: 'success', tooltipProps: { label: 'Ready to publish' } },
    ],
  },
};

export default {
  id: 'react-uswds-inspired-taggroup', title: 'Components/Data & Content/TagGroup',
  component: TagGroup,
  tags: ['USWDS-Inspired', 'autodocs'],
  argTypes: generatedArgTypes,
  excludeStories: ['storyDefs'],
};

export const Default = { args: storyDefs.Default };
export const Big = { args: storyDefs.Big };
export const WithTooltips = { args: storyDefs.WithTooltips };
