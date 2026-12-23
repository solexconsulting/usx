import React from 'react';
import config from '../config.json';
import { buildArgTypes, createDjangoStory, uswdsInitNote, componentInit } from '../../../../usx-stories/src/utils/storyHelpers.jsx';
import { storyDefs } from './DatePicker.React.stories.jsx';

const generatedArgTypes = buildArgTypes(config.props || {});

export default {
  excludeStories: ['Unenhanced'],
  id: 'django-uswds-datepicker', title: 'Components/Forms/DatePicker',
  tags: ['USWDS', 'autodocs'],
  argTypes: generatedArgTypes,
  parameters: {
    docs: {
      description: {
        component: uswdsInitNote('`datePicker.init()`')
      }
    }
  },
  decorators: [...componentInit('datePicker')]
};

const createStory = createDjangoStory({ componentName: 'date-picker' });

export const Default = createStory(storyDefs.Default);
export const Unenhanced = { ...createStory(storyDefs.Unenhanced), parameters: { docs: { description: { story: 'The date remains a plain text field. The calendar button, date validation, and formatted input require USWDS JavaScript.' } } } };
export const Disabled = createStory(storyDefs.Disabled);
export const Required = createStory(storyDefs.Required);
export const WithDefaultValue = createStory(storyDefs.WithDefaultValue);
export const WithError = createStory(storyDefs.WithError);
export const MinMaxDate = createStory(storyDefs.MinMaxDate);

export const WithValue = createStory(storyDefs.WithValue);
