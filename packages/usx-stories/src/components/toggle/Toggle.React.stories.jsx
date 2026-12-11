import React, { useState } from 'react';
import Toggle from '../../../../usx-react/src/components/toggle/Toggle.tsx';
import config from '../../../../usx-react/src/components/toggle/config.json';
import { buildArgTypes } from '../../utils/storyHelpers.jsx';

export const storyDefs = {
  Default: config.default,
  VisibleLabel: {
    id: 'show-pages',
    label: <strong>Show pages</strong>,
    labelClassName: 'text-bold',
    ariaLabel: 'Page status',
    options: ['Active', 'Drafts', 'Published', 'Archived'],
    defaultValue: 'Active',
    formGroupClassName: 'margin-bottom-2',
  },
  HiddenLabel: {
    id: 'preview-version',
    label: 'Preview version',
    screenReaderOnlyLabel: true,
    options: ['Latest saved', 'Live version'],
    defaultValue: 'Latest saved',
  },
  WithHint: {
    id: 'activity-period',
    label: 'Activity period',
    hint: 'Choose the period to show in the report.',
    options: ['Week', 'Month'],
    defaultValue: 'Week',
  },
  CustomWidths: {
    id: 'toggle-widths',
    label: 'Preview version',
    className: 'width-full tablet:width-mobile',
    options: [
      { value: 'saved', label: 'Latest saved', className: 'width-15' },
      { value: 'live', label: 'Live version', className: 'width-card' },
    ],
    defaultValue: 'saved',
  },
  IconVariant: {
    id: 'transport-mode',
    ariaLabel: 'Transport mode',
    variant: 'icon',
    options: [
      { value: 'bike', label: 'Bike', icon: 'directions_bike' },
      { value: 'bus', label: 'Bus', icon: 'directions_bus' },
      { value: 'flight', label: 'Flight', icon: 'flight' },
    ],
    defaultValue: 'bus',
    name: 'transport-mode',
  },
  Controlled: {
    id: 'controlled-toggle',
    ariaLabel: 'Controlled selection',
    formGroup: false,
    options: [
      { value: 'option1', label: 'Option 1' },
      { value: 'option2', label: 'Option 2' },
      { value: 'option3', label: 'Option 3' },
    ],
    value: 'option2',
    name: 'controlled-toggle',
  },
  Required: {
    id: 'required-toggle',
    ariaLabel: 'Delivery method',
    name: 'delivery',
    required: true,
    options: [
      { value: 'Email', label: 'Email' },
      { value: 'Post', label: 'Post' },
    ],
  },
  Numeric: {
    id: 'numeric-toggle',
    ariaLabel: 'Items per page',
    name: 'page-size',
    options: [
      { value: 0, label: '0' },
      { value: 10, label: '10' },
      { value: 25, label: '25' },
    ],
    defaultValue: 0,
  },
  PrimitiveOptions: {
    id: 'primitive-toggle',
    ariaLabel: 'Simple choices',
    name: 'simple-choice',
    options: ['Small', 0, 5],
    defaultValue: 0,
  },
  TotallyDisabled: {
    id: 'disabled-toggle',
    ariaLabel: 'Unavailable choices',
    options: [
      { value: 'option1', label: 'Option 1' },
      { value: 'option2', label: 'Option 2' },
      { value: 'option3', label: 'Option 3' },
    ],
    disabled: true,
    name: 'disabled-toggle',
  },
  PartiallyDisabled: {
    id: 'partially-disabled-toggle',
    ariaLabel: 'Available choices',
    options: [
      { value: 'option1', label: 'Option 1' },
      { value: 'option2', label: 'Option 2', disabled: true },
      { value: 'option3', label: 'Option 3' },
    ],
    defaultValue: 'option1',
    name: 'partially-disabled-toggle',
  },
};

export default {
  title: 'React/USWDS-Inspired/Toggle',
  component: Toggle,
  tags: ['USWDS-Inspired', 'autodocs'],
  argTypes: buildArgTypes(config.props || {}),
  excludeStories: ['storyDefs'],
};

export const Default = { args: storyDefs.Default };
export const VisibleLabel = { args: storyDefs.VisibleLabel };
export const HiddenLabel = { args: storyDefs.HiddenLabel };
export const WithHint = { args: storyDefs.WithHint };
export const CustomWidths = { args: storyDefs.CustomWidths };
export const Icon = { args: storyDefs.IconVariant };
export const Controlled = {
  args: storyDefs.Controlled,
  render: function ControlledToggle(args) {
    const [value, setValue] = useState(args.value);
    return (
      <>
        <Toggle {...args} value={value} onChange={setValue} />
        <p>Selected: {value}</p>
      </>
    );
  },
};
export const TotallyDisabled = { args: storyDefs.TotallyDisabled };
export const PartiallyDisabled = { args: storyDefs.PartiallyDisabled };

export const Required = {
  args: storyDefs.Required,
  render: (args) => (
    <form onSubmit={(event) => event.preventDefault()}>
      <Toggle {...args} />
      <div className="margin-top-2">
        <button className="usa-button usx-button usa-button--primary" type="submit">
          Submit
        </button>{' '}
        <button className="usa-button usx-button usa-button--outline" type="reset">
          Reset
        </button>
      </div>
    </form>
  ),
};
export const Numeric = { args: storyDefs.Numeric };
export const PrimitiveOptions = { args: storyDefs.PrimitiveOptions };
