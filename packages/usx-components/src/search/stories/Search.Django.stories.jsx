import { withSearchLinks } from './SearchLinks.jsx';
import config from '../config.json';
import { buildArgTypes, createDjangoStory } from '../../../../usx-stories/src/utils/storyHelpers.jsx';
import { storyDefs, submissionDemo } from './Search.React.stories.jsx';

const generatedArgTypes = buildArgTypes(config.props || {});

export default {
  decorators: [withSearchLinks],
  id: 'django-uswds-search', title: 'Components/Navigation/Search',
  tags: ['USWDS', 'autodocs'],
  argTypes: generatedArgTypes,
  excludeStories: [],
};

const createStory = createDjangoStory({ componentName: 'search' });

export const Default = createStory(storyDefs.Default);
export const CustomPlaceholder = createStory(storyDefs.CustomPlaceholder);
export const WithDefaultValue = createStory(storyDefs.WithDefaultValue);
export const Big = createStory(storyDefs.Big);
export const IconOnly = createStory(storyDefs.IconOnly);
export const BigIconOnly = createStory(storyDefs.BigIconOnly);
export const NonStandardIcon = createStory(storyDefs.NonStandardIcon);
export const WithCustomButtonVariant = createStory(storyDefs.WithCustomButtonVariant);
export const CustomLabel = createStory(storyDefs.CustomLabel);
export const IconOnlyCustomLabel = createStory(storyDefs.IconOnlyCustomLabel);
export const CustomAriaLabel = createStory(storyDefs.CustomAriaLabel);
export const CustomSearchKey = createStory(storyDefs.CustomSearchKey);
export const GoogleAction = createStory(storyDefs.GoogleAction);
export const PathAction = createStory(storyDefs.PathAction);
export const WithOnSubmit = { ...createStory(storyDefs.WithOnSubmit), decorators: [submissionDemo] };

export const WithValue = createStory(storyDefs.WithValue);
