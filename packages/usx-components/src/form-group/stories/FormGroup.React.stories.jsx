import { storyDefaultArgs } from '../../../../usx-stories/src/utils/storyHelpers.jsx';
import React from 'react';
import FormGroup from '../FormGroup.tsx';
import config from '../config.json';
import { buildArgTypes } from '../../../../usx-stories/src/utils/storyHelpers.jsx';
import Input from '../../input/Input.tsx';

const generatedArgTypes = buildArgTypes(config.props || {});

export default {
  id: 'react-uswds-formgroup', title: 'Components/Forms/FormGroup',
  component: FormGroup,
  tags: ['USWDS', 'autodocs'],
  argTypes: generatedArgTypes,
  excludeStories: ['storyDefs'],
};

const errorInput = (
  <Input id="form-group-error-input" label="Error state" error="This field is required." />
);

const successInput = (
  <Input id="form-group-success-input" label="Success state" success="Looks good!" />
);

export const storyDefs = {
  Default: storyDefaultArgs(config.default),
  ErrorState: {
    error: true,
    children: errorInput,
  },
  SuccessState: {
    children: successInput,
  },
};

export const Default = { args: storyDefs.Default };
export const ErrorState = { args: storyDefs.ErrorState };
export const SuccessState = { args: storyDefs.SuccessState };
