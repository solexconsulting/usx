import React from 'react';
import config from '../config.json';
import { buildArgTypes, createDjangoStory, uswdsInitNote, componentInit } from '../../../../usx-stories/src/utils/storyHelpers.jsx';
import { storyDefs } from './Banner.React.stories.jsx';

const generatedArgTypes = buildArgTypes(config.props || {});

export default {
  id: 'django-uswds-banner', title: 'Components/Layout & Page Structure/Banner',
  tags: ['USWDS', 'autodocs'],
  argTypes: generatedArgTypes,
  excludeStories: ['Unenhanced'],
  parameters: {
    docs: {
      description: {
        component: uswdsInitNote('`banner.init()`')
      }
    }
  },
  decorators: [...componentInit('banner')]
};

const createStory = createDjangoStory({ componentName: 'banner' });

export const Default = createStory(storyDefs.Default);
export const Unenhanced = { ...createStory(storyDefs.Unenhanced), parameters: { docs: { description: { story: 'The government-site guidance remains collapsed when the USWDS banner script is unavailable.' } } } };
export const Mil = { name: '.mil TLD', ...createStory(storyDefs.Mil) };
export const Custom = { name: 'Custom text and TLD', ...createStory(storyDefs.Custom) };
export const CustomFlag = createStory(storyDefs.CustomFlag);
