import config from '../config.json';
import { buildArgTypes, createDjangoStory } from '../../../../usx-stories/src/utils/storyHelpers.jsx';
import { storyDefs } from './Input.React.stories.jsx';

const generatedArgTypes = buildArgTypes(config.props || {});

export default {
  id: 'django-uswds-input', title: 'Components/Forms/Input',
  tags: ['USWDS', 'autodocs'],
  argTypes: generatedArgTypes,
  excludeStories: [],
};

const createStory = createDjangoStory({ componentName: 'input' });

export const Default = createStory(storyDefs.Default);
export const WithHint = createStory(storyDefs.WithHint);
export const Required = createStory(storyDefs.Required);
export const ScreenReaderOnlyLabel = createStory(storyDefs.ScreenReaderOnlyLabel);
export const ErrorState = createStory(storyDefs.ErrorState);
export const ErrorStateNoMessage = createStory(storyDefs.ErrorStateNoMessage);
export const SuccessState = createStory(storyDefs.SuccessState);
export const SuccessStateNoMessage = createStory(storyDefs.SuccessStateNoMessage);
export const Disabled = createStory(storyDefs.Disabled);

export const Value = createStory(storyDefs.Value);
export const DefaultValue = createStory(storyDefs.DefaultValue);
