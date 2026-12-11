import { controlledStory } from '../../utils/storyHelpers.jsx';
import Input from '../../../../usx-react/src/components/input/Input.tsx';
import inputConfig from '../../../../usx-react/src/components/input/config.json';
import { buildArgTypes } from '../../utils/storyHelpers.jsx';

const generatedArgTypes = buildArgTypes(inputConfig.props || {});

export default {
  title: 'React/USWDS/Input',
  component: Input,
  tags: ['USWDS', 'autodocs'],
  argTypes: generatedArgTypes,
  excludeStories: ['storyDefs'],
};

const previewPlaceholder = { placeholder: inputConfig.default.placeholder };

export const storyDefs = {
  Default: inputConfig.default,
  Value: { ...previewPlaceholder, id: 'input-value', label: 'Current value', value: 'Current value', defaultValue: 'Ignored default' },
  DefaultValue: { ...previewPlaceholder, id: 'input-default-value', label: 'Initial value', defaultValue: 'Editable initial value' },
  WithHint: {
    ...previewPlaceholder,
    id: 'example-input-2',
    label: 'Input with hint',
    hint: 'Enter your full legal name.',
  },
  Required: {
    ...previewPlaceholder,
    id: 'example-input-3',
    label: 'Required input',
    required: true,
  },
  ScreenReaderOnlyLabel: {
    id: 'example-input-4',
    label: 'Visually hidden label',
    screenReaderOnlyLabel: true,
    placeholder: 'Search…',
  },
  ErrorState: {
    ...previewPlaceholder,
    id: 'example-input-5',
    label: 'Error state input',
    error: 'Enter a valid email address.',
  },
  ErrorStateNoMessage: {
    ...previewPlaceholder,
    id: 'example-input-6',
    label: 'Error state (no message)',
    error: true,
  },
  SuccessState: {
    ...previewPlaceholder,
    id: 'example-input-7',
    label: 'Success state input',
    success: 'Your email address has been accepted.',
  },
  SuccessStateNoMessage: {
    ...previewPlaceholder,
    id: 'example-input-8',
    label: 'Success state (no message)',
    success: true,
  },
  Disabled: {
    ...previewPlaceholder,
    id: 'example-input-9',
    label: 'Disabled input',
    disabled: true,
  },
};

export const Default = { args: storyDefs.Default };
export const WithHint = { args: storyDefs.WithHint };
export const Required = { args: storyDefs.Required };
export const ScreenReaderOnlyLabel = { args: storyDefs.ScreenReaderOnlyLabel };
export const ErrorState = { args: storyDefs.ErrorState };
export const ErrorStateNoMessage = { args: storyDefs.ErrorStateNoMessage };
export const SuccessState = { args: storyDefs.SuccessState };
export const SuccessStateNoMessage = { args: storyDefs.SuccessStateNoMessage };
export const Disabled = { args: storyDefs.Disabled };

export const Value = controlledStory(Input, storyDefs.Value);
export const DefaultValue = { args: storyDefs.DefaultValue };
