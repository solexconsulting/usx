import config from '../config.json';
import { buildArgTypes, createDjangoStory } from '../../../../usx-stories/src/utils/storyHelpers.jsx';
import { storyDefs } from './Select.React.stories.jsx';

const generatedArgTypes = buildArgTypes(config.props || {});

export default {
  id: 'django-uswds-select', title: 'Components/Forms/Select',
  tags: ['USWDS', 'autodocs'],
  argTypes: generatedArgTypes,
  excludeStories: [],
};

const createStory = createDjangoStory({ componentName: 'select' });

export const Default = createStory(storyDefs.Default);
export const CustomPlaceholder = createStory(storyDefs.CustomPlaceholder);
export const NoPlaceholder = createStory(storyDefs.NoPlaceholder);
export const NoPlaceholderWithValue = createStory(storyDefs.NoPlaceholderWithValue);
export const Required = createStory(storyDefs.Required);
export const ErrorState = createStory(storyDefs.ErrorState);
export const SuccessState = createStory(storyDefs.SuccessState);
export const Disabled = createStory(storyDefs.Disabled);
export const DisabledWithError = createStory(storyDefs.DisabledWithError);
export const DefaultValue = createStory(storyDefs.DefaultValue);
export const WithHint = createStory(storyDefs.WithHint);
export const CustomLabelClass = createStory(storyDefs.CustomLabelClass);
export const ScreenReaderOnlyLabel = createStory(storyDefs.ScreenReaderOnlyLabel);
export const Value = createStory(storyDefs.Value);
