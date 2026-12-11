import CheckboxGroup from '../../../../usx-react/src/components/checkbox-group/CheckboxGroup.tsx';
import config from '../../../../usx-react/src/components/checkbox-group/config.json';
import { buildArgTypes } from '../../utils/storyHelpers.jsx';

const generatedArgTypes = buildArgTypes(config.props || {});

export default {
  title: 'React/USWDS-Inspired/CheckboxGroup',
  component: CheckboxGroup,
  tags: ['USWDS-Inspired', 'autodocs'],
  excludeStories: ['storyDefs'],
  argTypes: generatedArgTypes,
};

const options = [
  { value: 'sojourner-truth', label: 'Sojourner Truth' },
  { value: 'frederick-douglass', label: 'Frederick Douglass' },
  { value: 'booker-t-washington', label: 'Booker T. Washington' },
  { value: 'george-washington-carver', label: 'George Washington Carver', disabled: true },
];

const optionsWithDescriptions = [
  {
    value: 'sojourner-truth',
    label: 'Sojourner Truth',
    description: "A prominent abolitionist and women's rights activist.",
  },
  {
    value: 'frederick-douglass',
    label: 'Frederick Douglass',
    description:
      'A former enslaved person who became a national leader of the abolitionist movement.',
  },
];

export const storyDefs = {
  Default: config.default,
  WithInitialChecks: {
    id: 'historical-figures-initial-checks',
    name: 'historical-figures-initial-checks',
    legend: 'Initially checked options',
    checkboxProps: [
      { ...options[0], defaultChecked: true },
      { ...options[1], defaultChecked: true },
      options[2],
    ],
  },
  WithDescriptions: {
    id: 'historical-figures-with-descriptions',
    name: 'historical-figures-with-descriptions',
    legend: 'Select any that apply',
    checkboxProps: optionsWithDescriptions,
  },
  WithHint: {
    id: 'historical-figures-hint',
    name: 'historical-figures-hint',
    legend: 'Select any that apply',
    hint: 'Choose all that apply.',
    checkboxProps: options,
  },
  WithError: {
    id: 'historical-figures-error',
    name: 'historical-figures-error',
    legend: 'Select any that apply',
    error: 'Select at least one option.',
    checkboxProps: options,
  },
  Tile: {
    id: 'tile-options',
    name: 'tile-options',
    legend: 'Select any that apply',
    tile: true,
    checkboxProps: options,
  },
  Small: {
    id: 'small-options',
    name: 'small-options',
    legend: 'Select any that apply',
    small: true,
    checkboxProps: options,
  },
};

export const Default = {
  args: storyDefs.Default,
};

export const WithDescriptions = {
  args: storyDefs.WithDescriptions,
};

export const WithHint = {
  args: storyDefs.WithHint,
};

export const WithError = {
  args: storyDefs.WithError,
};

export const Tile = {
  args: storyDefs.Tile,
};

export const Small = {
  args: storyDefs.Small,
};

export const WithInitialChecks = { args: storyDefs.WithInitialChecks };
