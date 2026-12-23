import config from '../config.json';
import { buildArgTypes, createDjangoStory } from '../../../../usx-stories/src/utils/storyHelpers.jsx';
import { storyDefs } from './Required.React.stories.jsx';

const generatedArgTypes = buildArgTypes(config.props || {});

export default {
  id: 'django-usx-required', title: 'Components/Forms/Required',
  tags: ['USX', 'autodocs'],
  argTypes: generatedArgTypes,
  excludeStories: [],
};

const createStory = createDjangoStory({ componentName: 'required' });

export const Default = createStory(storyDefs.Default);
export const WithCustomTitle = createStory(storyDefs.WithCustomTitle);
