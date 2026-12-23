// import React from 'react';
import config from '../config.json';
import { buildArgTypes, createDjangoStory, componentInit } from '../../../../usx-stories/src/utils/storyHelpers.jsx';
import { storyDefs } from './Accordion.React.stories.jsx';

export default {
  excludeStories: ['Unenhanced'],
  id: 'django-uswds-accordion', title: 'Components/Actions & Interaction/Accordion',
  tags: ['USWDS', 'autodocs'],
  argTypes: buildArgTypes(config.props || {}),
  decorators: [...componentInit('accordion')],
};

const createStory = createDjangoStory({ componentName: 'accordion' });
const allowedPropNames = new Set(Object.keys(config.props || {}));
const toDjangoArgs = (args) =>
  Object.fromEntries(Object.entries(args).filter(([key]) => allowedPropNames.has(key)));

export const Default = createStory(toDjangoArgs(storyDefs.Default));
export const Unenhanced = { ...createStory(toDjangoArgs(storyDefs.Unenhanced)), parameters: { docs: { description: { story: 'The first section starts open so its content remains readable. Without JavaScript, the other accordion buttons cannot expand their sections.' } } } };
export const Bordered = createStory(toDjangoArgs(storyDefs.Bordered));
export const InitiallyExpanded = createStory(toDjangoArgs(storyDefs.InitiallyExpanded));
export const MultiSelectable = createStory(toDjangoArgs(storyDefs.MultiSelectable));
export const CustomHeadingAs = createStory(toDjangoArgs(storyDefs.CustomHeadingAs));
export const BorderedMultiSelectableH4 = createStory(
  toDjangoArgs(storyDefs.BorderedMultiSelectableH4)
);
export const IconStart = createStory(toDjangoArgs(storyDefs.IconStart));
export const IconEnd = createStory(toDjangoArgs(storyDefs.IconEnd));
