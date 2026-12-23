import React from 'react';
import config from '../config.json';
import { buildArgTypes, createDjangoStory, uswdsInitNote, componentInit } from '../../../../usx-stories/src/utils/storyHelpers.jsx';
import { storyDefs } from './LanguageSelector.React.stories.jsx';

export default {
  excludeStories: ['Unenhanced'],
  id: 'django-uswds-languageselector', title: 'Components/Navigation/LanguageSelector',
  tags: ['USWDS', 'autodocs'],
  argTypes: buildArgTypes(config.props || {}),
  parameters: {
    docs: {
      description: {
        component: uswdsInitNote('`languageSelector.init()`')
      }
    }
  },
  decorators: [...componentInit('languageSelector')],
};

const createStory = createDjangoStory({ componentName: 'language-selector' });
const allowedPropNames = new Set(Object.keys(config.props || {}));
const toDjangoArgs = (args) => Object.fromEntries(
  Object.entries(args).filter(([key]) => allowedPropNames.has(key))
);

export const Default = createStory(toDjangoArgs(storyDefs.Default));
export const Unenhanced = { ...createStory(toDjangoArgs(storyDefs.Unenhanced)), parameters: { docs: { description: { story: 'The language choices remain in the markup, but the menu cannot be opened without USWDS JavaScript.' } } } };
export const ManyLanguages = createStory(toDjangoArgs(storyDefs.ManyLanguages));
export const Unstyled = createStory(toDjangoArgs(storyDefs.Unstyled));
export const Small = createStory(toDjangoArgs(storyDefs.Small));
