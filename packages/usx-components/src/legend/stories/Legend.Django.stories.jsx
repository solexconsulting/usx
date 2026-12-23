import config from '../config.json';
import { buildArgTypes, createDjangoStory } from '../../../../usx-stories/src/utils/storyHelpers.jsx';
import { storyDefs } from './Legend.React.stories.jsx';

const generatedArgTypes = buildArgTypes(config.props || {});

export default {
  id: 'django-uswds-legend', title: 'Components/Forms/Legend',
  tags: ['USWDS', 'autodocs'],
  argTypes: generatedArgTypes,
  excludeStories: [],
};

const createStory = createDjangoStory({ componentName: 'legend' });

export const Default = createStory(storyDefs.Default);
export const WithAdditionalClasses = createStory(storyDefs.WithAdditionalClasses);
export const WithRequired = createStory(storyDefs.WithRequired);
export const Large = createStory(storyDefs.Large);