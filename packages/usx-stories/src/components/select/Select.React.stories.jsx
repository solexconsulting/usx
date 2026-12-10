import { controlledStory } from '../../utils/storyHelpers.jsx';
import Select from '../../../../usx-react/src/components/select/Select.tsx';
import config from '../../../../usx-react/src/components/select/config.json';
import { buildArgTypes } from '../../utils/storyHelpers.jsx';

const generatedArgTypes = buildArgTypes(config.props || {});

const sampleOptions = [
  { value: 'option1', label: 'Option A&nbsp;' },
  { value: 'option2', label: 'Option B' },
  { value: 'option3', label: 'Option C' },
];

const spaceOptions = [
  { value: 'all', label: 'All spaces' },
  { value: 'personal', label: 'Personal' },
  { value: 'shared', label: 'Shared' },
];

export default {
  title: 'React/USWDS/Select',
  component: Select,
  tags: ['USWDS', 'autodocs'],
  argTypes: generatedArgTypes,
  excludeStories: ['storyDefs'],
};

export const storyDefs = {
  Default: config.default,
  CustomPlaceholder: {
    id: 'select-custom-placeholder', label: 'Space', options: spaceOptions, placeholder: 'Choose a space',
  },
  NoPlaceholder: {
    id: 'select-no-placeholder', label: 'Filter spaces', options: spaceOptions, placeholder: false,
  },
  NoPlaceholderWithValue: {
    id: 'select-no-placeholder-value', label: 'Filter spaces', options: spaceOptions, placeholder: false, value: 'all',
  },
  Required: {
    id: 'select-required', label: 'Space', options: spaceOptions, required: true,
  },
  Value: { id: 'select-value', label: 'Current selection', options: sampleOptions, value: 'option3', defaultValue: 'option2' },
  ErrorState: {
    id: 'select-error',
    label: 'Dropdown label',
    options: sampleOptions,
    hint: 'This is a select with an error message.',
    error: 'Selection error message',
  },
  SuccessState: {
    id: 'select-success',
    label: 'Success state select',
    options: sampleOptions,
    success: 'Success message goes here.',
  },
  Disabled: {
    id: 'select-disabled',
    label: 'Disabled select',
    options: sampleOptions,
    disabled: true,
  },
  DisabledWithError: {
    id: 'select-disabled-error',
    label: 'Disabled with error',
    options: sampleOptions,
    disabled: true,
    error: 'This field is disabled due to an error.',
  },
  DefaultValue: {
    id: 'select-default-value',
    label: 'Select with default value',
    options: sampleOptions,
    defaultValue: 'option2',
  },
  WithHint: {
    id: 'select-with-hint',
    label: 'Select with hint',
    options: sampleOptions,
    hint: 'This is a helpful hint for the select.',
  },
  CustomLabelClass: {
    id: 'select-custom-label',
    label: 'Select a category',
    labelClassName: 'text-bold',
    options: sampleOptions,
  },
  ScreenReaderOnlyLabel: {
    id: 'select-hidden-label',
    label: 'Select a category',
    screenReaderOnlyLabel: true,
    options: sampleOptions,
  },
};

export const Default = { args: storyDefs.Default };
export const CustomPlaceholder = { args: storyDefs.CustomPlaceholder };
export const NoPlaceholder = { args: storyDefs.NoPlaceholder };
export const NoPlaceholderWithValue = controlledStory(Select, storyDefs.NoPlaceholderWithValue);
export const Required = { args: storyDefs.Required };
export const ErrorState = { args: storyDefs.ErrorState };
export const SuccessState = { args: storyDefs.SuccessState };
export const Disabled = { args: storyDefs.Disabled };
export const DisabledWithError = { args: storyDefs.DisabledWithError };
export const DefaultValue = { args: storyDefs.DefaultValue };
export const WithHint = { args: storyDefs.WithHint };
export const CustomLabelClass = { args: storyDefs.CustomLabelClass };
export const ScreenReaderOnlyLabel = { args: storyDefs.ScreenReaderOnlyLabel };

export const Value = controlledStory(Select, storyDefs.Value);
