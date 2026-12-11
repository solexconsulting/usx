import React from 'react';
import TimePicker from '../../../../usx-react/src/components/time-picker/TimePicker.tsx';
import config from '../../../../usx-react/src/components/time-picker/config.json';
import { buildArgTypes, uswdsInitNote, componentInit } from '../../utils/storyHelpers.jsx';

const generatedArgTypes = buildArgTypes(config.props || {});

export default {
  title: 'React/USWDS/TimePicker',
  component: TimePicker,
  tags: ['USWDS', 'autodocs'],
  argTypes: generatedArgTypes,
  excludeStories: ['storyDefs', 'Unenhanced'],
  parameters: {
    docs: {
      description: {
        component: uswdsInitNote('`timePicker.init()`')
      }
    }
  },
  decorators: [...componentInit('timePicker')]
};

export const storyDefs = {
  Default: config.default,
  WithValue: { ...config.default, id: 'appointment-time-value', name: 'appointment-time-value', label: 'Prefilled time', value: '2:30pm', defaultValue: '1:00pm' },
  Unenhanced: { ...config.default, id: 'appointment-time-unenhanced', name: 'appointment-time-unenhanced', extraAttributes: { 'data-enhanced': 'true' } },
  Disabled: {
    id: 'appointment-time-disabled',
    name: 'appointment-time-disabled',
    label: 'Appointment time',
    hint: 'Select a time from the dropdown or type to jump to the first matching time.',
    disabled: true,
  },
  AriaDisabled: {
    id: 'appointment-time-aria-disabled',
    name: 'appointment-time-aria-disabled',
    label: 'Appointment time',
    hint: 'Select a time from the dropdown or type to jump to the first matching time.',
    ariaDisabled: true,
  },
  Required: {
    id: 'appointment-time-required',
    name: 'appointment-time-required',
    label: 'Appointment time',
    hint: 'Select a time from the dropdown or type to jump to the first matching time.',
    required: true,
  },
  WithDefaultValue: {
    id: 'appointment-time-default-value',
    name: 'appointment-time-default-value',
    label: 'Appointment time',
    hint: 'Select a time from the dropdown or type to jump to the first matching time.',
    defaultValue: '1:00pm',
  },
  WithError: {
    id: 'appointment-time-error',
    name: 'appointment-time-error',
    label: 'Appointment time',
    hint: 'Select a time from the dropdown or type to jump to the first matching time.',
    error: 'Select a valid appointment time.',
  },
  MinMaxStep: {
    id: 'appointment-time-min-max-step',
    name: 'appointment-time-min-max-step',
    label: 'Appointment time',
    hint: 'Select a time from the dropdown or type to jump to the first matching time.',
    minTime: '09:00',
    maxTime: '17:00',
    step: '15',
  },
};

export const Default = { args: storyDefs.Default };
export const Unenhanced = { args: storyDefs.Unenhanced, parameters: { docs: { description: { story: 'The native text field remains available. Suggested times, filtering, and time formatting require USWDS JavaScript.' } } } };
export const Disabled = { args: storyDefs.Disabled };
export const AriaDisabled = { args: storyDefs.AriaDisabled };
export const Required = { args: storyDefs.Required };
export const WithDefaultValue = { args: storyDefs.WithDefaultValue };
export const WithError = { args: storyDefs.WithError };
export const MinMaxStep = { args: storyDefs.MinMaxStep };

export const WithValue = { args: storyDefs.WithValue };
