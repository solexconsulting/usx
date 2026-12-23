import config from '../config.json';
import { buildArgTypes, createDjangoStory } from '../../../../usx-stories/src/utils/storyHelpers.jsx';
import { storyDefs } from './SummaryBox.React.stories.jsx';

const generatedArgTypes = buildArgTypes(config.props || {});

export default {
  id: 'django-uswds-summarybox', title: 'Components/Feedback & Status/SummaryBox',
  tags: ['USWDS', 'autodocs'],
  argTypes: generatedArgTypes,
  excludeStories: [],
};

const createStory = createDjangoStory({ componentName: 'summary-box' });

export const Default = createStory(storyDefs.Default);
export const StoryStep1Context = createStory(storyDefs.StoryStep1Context);
export const StoryStep2Actions = createStory(storyDefs.StoryStep2Actions);
export const StoryStep3Outcomes = createStory(storyDefs.StoryStep3Outcomes);
export const StoryStep4Decision = createStory(storyDefs.StoryStep4Decision);
export const WithListComponent = {
  ...createStory(storyDefs.WithListComponent),
  name: 'Action plan summary',
};
export const WithIconHighlights = {
  ...createStory(storyDefs.WithIconHighlights),
  name: 'KPI highlights summary',
};
