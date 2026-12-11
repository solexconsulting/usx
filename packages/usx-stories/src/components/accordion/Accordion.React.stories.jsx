import React from 'react';
import { Accordion } from '../../../../usx-react/src/components/accordion/Accordion.tsx';
import config from '../../../../usx-react/src/components/accordion/config.json';
import { buildArgTypes, uswdsInitNote, componentInit } from '../../utils/storyHelpers.jsx';
import { fn } from 'storybook/test';

const generatedArgTypes = buildArgTypes(config.props || {});

export default {
  title: 'React/USWDS/Accordion',
  component: Accordion,
  tags: ['USWDS', 'autodocs'],
  argTypes: generatedArgTypes,
  excludeStories: ['storyDefs', 'Unenhanced'],
  parameters: {
    docs: {
      description: {
        component:
          uswdsInitNote('`accordion.init()`') +
          '\n\nSet iconPosition to "start" or "end" for one accordion. Leave it unset to use the global USWDS or theme setting ($theme-accordion-icon-position in Sass).',
      },
    },
  },
  decorators: [...componentInit('accordion')],
};

const items1 = [
  {
    id: 'item-1',
    title: 'Accordion Item 1',
    children: 'Content for accordion item 1.',
  },
  {
    id: 'item-2',
    title: 'Accordion Item 2',
    children: 'Content for accordion item 2.',
  },
  {
    id: 'item-3',
    title: 'Accordion Item 3',
    children: 'Content for accordion item 3.',
  },
];

export const storyDefs = {
  Default: config.default,
  Unenhanced: { ...config.default, id: 'accordion-unenhanced', items: config.default.items.map((item, index) => ({ ...item, id: `accordion-unenhanced-${index}`, defaultExpanded: index === 0 })), extraAttributes: { 'data-enhanced': 'true' } },
  Bordered: {
    id: 'accordion-bordered',
    items: items1,
    bordered: true,
  },
  MultiSelectable: {
    id: 'accordion-multi',
    items: items1,
    multiselectable: true,
  },
  CustomHeadingAs: {
    id: 'accordion-h2',
    items: items1,
    headingAs: 'h2',
  },
  BorderedMultiSelectableH4: {
    id: 'accordion-bordered-multi-h4',
    items: items1,
    bordered: true,
    multiselectable: true,
    headingAs: 'h4',
  },
  IconStart: {
    id: 'accordion-icon-start',
    items: items1,
    iconPosition: 'start',
  },
  IconEnd: {
    id: 'accordion-icon-end',
    items: items1,
    iconPosition: 'end',
  },
  InitiallyExpanded: {
    id: 'accordion-initially-expanded',
    items: items1.map((item, index) => ({
      ...item,
      id: `accordion-initially-expanded-${item.id}`,
      defaultExpanded: index === 0,
      handleToggle: fn(),
    })),
  },
};

for (const args of Object.values(storyDefs)) {
  args.items = args.items.map((item) => ({ ...item, id: `${args.id}-${item.id}` }));
}

export const Default = {args: storyDefs.Default};
export const Unenhanced = { args: storyDefs.Unenhanced, parameters: { docs: { description: { story: 'The first section starts open so its content remains readable. Without JavaScript, the other accordion buttons cannot expand their sections.' } } } };
export const Bordered = {args: storyDefs.Bordered};
export const InitiallyExpanded = {args: storyDefs.InitiallyExpanded};
export const MultiSelectable = {args: storyDefs.MultiSelectable};
export const CustomHeadingAs = {args: storyDefs.CustomHeadingAs};
export const BorderedMultiSelectableH4 = {args: storyDefs.BorderedMultiSelectableH4};
export const IconStart = {args: storyDefs.IconStart};
export const IconEnd = {args: storyDefs.IconEnd};
