
import ButtonGroup from '../../../../usx-react/src/components/button-group/ButtonGroup.tsx';
import config from '../../../../usx-react/src/components/button-group/config.json';
import { buildArgTypes } from '../../utils/storyHelpers.jsx';

const generatedArgTypes = buildArgTypes(config.props || {});

export default {
  title: 'React/USWDS/ButtonGroup',
  component: ButtonGroup,
  tags: ['USWDS', 'autodocs'],
  argTypes: generatedArgTypes,
  excludeStories: ['storyDefs'],
};

const story1Args = {
  buttonProps: [
    { variant: 'outline', iconProps: [{ name: 'navigate_far_before'}], extraAttributes: { 'aria-label': 'First page' } },
    { variant: 'primary', iconProps: [{ name: 'navigate_before' }], extraAttributes: { 'aria-label': 'Previous page' } },
    { variant: 'primary', iconProps: [{ name: 'navigate_next' }], extraAttributes: { 'aria-label': 'Next page' } },
    { variant: 'outline', iconProps: [{ name: 'navigate_far_next'}], extraAttributes: { 'aria-label': 'Last page' } }
  ]
}

const story2Args = {
  buttonProps: [
    { variant: 'outline', iconProps: [{ name: 'navigate_far_before'}], extraAttributes: { 'aria-label': 'First page' } },
    { variant: 'primary', iconProps: [{ name: 'navigate_before' }], extraAttributes: { 'aria-label': 'Previous page' } },
    { variant: 'primary', iconProps: [{ name: 'navigate_next' }], extraAttributes: { 'aria-label': 'Next page' } },
    { variant: 'outline', iconProps: [{ name: 'navigate_far_next'}], extraAttributes: { 'aria-label': 'Last page' } }
  ],
  segmented: true
}

const story3Args = {
  buttonProps: [
    { children: 'Map', variant: 'secondary' },
    { children: 'Hybrid', variant: 'secondary' },
    { children: 'Satellite', variant: 'secondary' }
  ],
  segmented: true,
}

const story4Args = {
  buttonProps: [
    { children: 'Map', variant: 'accent-cool' },
    { children: 'Hybrid', variant: 'accent-cool' },
    { children: 'Satellite', variant: 'accent-cool' }
  ],
  segmented: true,
}

const story5Args = {
  buttonProps: [
    { children: 'Map', variant: 'accent-warm' },
    { children: 'Hybrid', variant: 'accent-warm' },
    { children: 'Satellite', variant: 'accent-warm' }
  ],
  segmented: true,
}

const popoverItem = (id, label) => ({
  popoverProps: {
    id,
    summaryProps: {
      children: label,
      className: 'usa-button usx-button usa-button--primary',
    },
    menuItems: [{ text: 'View details', href: '#details' }],
    panelShape: 'square',
  },
});

export const storyDefs = {
  Default: config.default,
  Icons: story1Args,
  SegmentedIcons: story2Args,
  SegmentedSecondary: story3Args,
  SegmentedAccentCool: story4Args,
  SegmentedAccentWarm: story5Args,
  PopoverTrigger: {
    buttonProps: [
      { children: 'Save', variant: 'primary' },
      popoverItem('button-group-popover', 'More actions'),
    ],
  },
  SegmentedPopoverTrigger: {
    segmented: true,
    buttonProps: [
      { children: 'Map', variant: 'primary' },
      popoverItem('button-group-segmented-popover', 'Hybrid'),
      { children: 'Satellite', variant: 'primary' },
    ],
  },
};

export const Default = {
  args: storyDefs.Default
}

export const Icons = {
  args: storyDefs.Icons
};

export const SegmentedIcons = {
  args: storyDefs.SegmentedIcons
};

export const SegmentedSecondary = {
  args: storyDefs.SegmentedSecondary
};

export const SegmentedAccentCool = {
  args: storyDefs.SegmentedAccentCool
};

export const SegmentedAccentWarm = {
  args: storyDefs.SegmentedAccentWarm
};

export const PopoverTrigger = { args: storyDefs.PopoverTrigger, tags: ['USX'] };
export const SegmentedPopoverTrigger = { args: storyDefs.SegmentedPopoverTrigger, tags: ['USX'] };
