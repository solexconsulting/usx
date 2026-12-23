import config from '../config.json';
import { buildArgTypes, createDjangoStory } from '../../../../usx-stories/src/utils/storyHelpers.jsx';
import { storyDefs } from './Attribution.React.stories.jsx';

export default {
  id: 'django-usx-attribution', title: 'Components/Data & Content/Attribution',
  tags: ['USX', 'autodocs'],
  argTypes: buildArgTypes(config.props || {}),
};

const createStory = createDjangoStory({ componentName: 'attribution' });

export const Default = createStory(storyDefs.Default);
export const WithAvatar = createStory(storyDefs.WithAvatar);
export const WithInitials = createStory(storyDefs.WithInitials);
export const WithPersonIcon = createStory(storyDefs.WithPersonIcon);
