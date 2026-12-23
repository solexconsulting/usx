import config from '../config.json';
import { buildArgTypes, createDjangoStory } from '../../../../usx-stories/src/utils/storyHelpers.jsx';
import { storyDefs } from './CheckboxGroup.React.stories.jsx';

export default {
  id: 'django-uswds-inspired-checkboxgroup', title: 'Components/Forms/CheckboxGroup',
  tags: ['USWDS-Inspired', 'autodocs'],
  argTypes: buildArgTypes(config.props || {}),
};

const createStory = createDjangoStory({ componentName: 'checkbox-group' });
const allowedPropNames = new Set(Object.keys(config.props || {}));
const toDjangoArgs = (args) =>
  Object.fromEntries(Object.entries(args).filter(([key]) => allowedPropNames.has(key)));

export const Default = createStory(toDjangoArgs(storyDefs.Default));
export const WithDescriptions = createStory(toDjangoArgs(storyDefs.WithDescriptions));
export const WithHint = createStory(toDjangoArgs(storyDefs.WithHint));
export const WithError = createStory(toDjangoArgs(storyDefs.WithError));
export const Tile = createStory(toDjangoArgs(storyDefs.Tile));
export const Small = createStory(toDjangoArgs(storyDefs.Small));
export const WithInitialChecks = createStory(toDjangoArgs(storyDefs.WithInitialChecks));
