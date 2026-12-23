import React from 'react';
import config from '../config.json';
import { buildArgTypes, createDjangoStory, uswdsInitNote, componentInit } from '../../../../usx-stories/src/utils/storyHelpers.jsx';
import { storyDefs } from './DateRangePicker.React.stories.jsx';

const generatedArgTypes = buildArgTypes(config.props || {});

export default {
  excludeStories: ['Unenhanced'],
  id: 'django-uswds-daterangepicker', title: 'Components/Forms/DateRangePicker',
  tags: ['USWDS', 'autodocs'],
  argTypes: generatedArgTypes,
  parameters: {
    docs: {
      description: {
        component: uswdsInitNote('`datePicker.init()` and `dateRangePicker.init()`')
      }
    }
  },
  decorators: [...componentInit('datePicker', 'dateRangePicker')]
};

const createStory = createDjangoStory({ componentName: 'date-range-picker' });

export const Default = createStory(storyDefs.Default);
export const Unenhanced = { ...createStory(storyDefs.Unenhanced), parameters: { docs: { description: { story: 'Both dates remain plain text fields. The linked calendars and range constraints require USWDS JavaScript.' } } } };
export const Disabled = createStory(storyDefs.Disabled);
export const Required = createStory(storyDefs.Required);
export const WithDefaultValues = createStory(storyDefs.WithDefaultValues);
export const WithError = createStory(storyDefs.WithError);
export const MinMaxDate = createStory(storyDefs.MinMaxDate);

export const WithValues = createStory(storyDefs.WithValues);
export const WithClearedStart = createStory(storyDefs.WithClearedStart);
