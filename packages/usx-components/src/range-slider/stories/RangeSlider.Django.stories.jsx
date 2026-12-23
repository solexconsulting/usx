import React from 'react';
import config from '../config.json';
import { buildArgTypes, createDjangoStory, uswdsInitNote, componentInit } from '../../../../usx-stories/src/utils/storyHelpers.jsx';
import { storyDefs } from './RangeSlider.React.stories.jsx';

const generatedArgTypes = buildArgTypes(config.props || {});

export default {
  excludeStories: ['Unenhanced'],
  id: 'django-uswds-rangeslider', title: 'Components/Forms/RangeSlider',
  tags: ['USWDS', 'autodocs'],
  argTypes: generatedArgTypes,
  parameters: {
    docs: {
      description: {
        component: uswdsInitNote('`range.init()`')
      }
    }
  },
  decorators: [...componentInit('range')]
};

const createStory = createDjangoStory({ componentName: 'range-slider' });

export const Default = createStory(storyDefs.Default);
export const Unenhanced = { ...createStory(storyDefs.Unenhanced), parameters: { docs: { description: { story: 'The native slider still moves. The USWDS current-value display and screen-reader value announcement are unavailable.' } } } };
export const WithUnit = createStory(storyDefs.WithUnit);
export const WithPreposition = createStory(storyDefs.WithPreposition);
export const FineStep = createStory(storyDefs.FineStep);
export const CustomRange = createStory(storyDefs.CustomRange);
export const WithError = createStory(storyDefs.WithError);
export const Disabled = createStory(storyDefs.Disabled);

export const WithValue = createStory(storyDefs.WithValue);
