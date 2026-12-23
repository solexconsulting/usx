import React from 'react';
import config from '../config.json';
import { buildArgTypes, createDjangoStory, uswdsInitNote, componentInit } from '../../../../usx-stories/src/utils/storyHelpers.jsx';
import { storyDefs } from './TimePicker.React.stories.jsx';

const generatedArgTypes = buildArgTypes(config.props || {});

export default {
  excludeStories: ['Unenhanced'],
  id: 'django-uswds-timepicker', title: 'Components/Forms/TimePicker',
  tags: ['USWDS', 'autodocs'],
  argTypes: generatedArgTypes,
  parameters: {
    docs: {
      description: {
        component: uswdsInitNote('`timePicker.init()`')
      }
    }
  },
  decorators: [...componentInit('timePicker')]
};

const createStory = createDjangoStory({ componentName: 'time-picker' });

export const Default = createStory(storyDefs.Default);
export const Unenhanced = { ...createStory(storyDefs.Unenhanced), parameters: { docs: { description: { story: 'The native text field remains available. Suggested times, filtering, and time formatting require USWDS JavaScript.' } } } };
export const Disabled = createStory(storyDefs.Disabled);
export const AriaDisabled = createStory(storyDefs.AriaDisabled);
export const Required = createStory(storyDefs.Required);
export const WithDefaultValue = createStory(storyDefs.WithDefaultValue);
export const WithError = createStory(storyDefs.WithError);
export const MinMaxStep = createStory(storyDefs.MinMaxStep);

export const WithValue = createStory(storyDefs.WithValue);
