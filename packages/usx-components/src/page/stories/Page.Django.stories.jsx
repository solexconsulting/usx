import config from '../config.json';
import { buildArgTypes, createDjangoStory } from '../../../../usx-stories/src/utils/storyHelpers.jsx';
import { storyDefs } from './Page.React.stories.jsx';

export default {
  id: 'django-usx-page', title: 'Components/Layout & Page Structure/Page',
  tags: ['USX', 'autodocs'],
  argTypes: buildArgTypes(config.props || {}),
  excludeStories: [],
};

const createStory = createDjangoStory({ componentName: 'page' });

export const Default = createStory(storyDefs.Default);
export const WithLongContent = createStory(storyDefs.WithLongContent);
export const WithEyebrow = createStory(storyDefs.WithEyebrow);
export const WithSubtitle = createStory(storyDefs.WithSubtitle);
export const WithDescription = createStory(storyDefs.WithDescription);
export const WithRichSummary = createStory(storyDefs.WithRichSummary);
export const WithTags = createStory(storyDefs.WithTags);
export const WithSummary = createStory(storyDefs.WithSummary);
export const WithActions = createStory(storyDefs.WithActions);
export const WithEndAlignedActions = createStory(storyDefs.WithEndAlignedActions);
export const WithClasses = createStory(storyDefs.WithClasses);
