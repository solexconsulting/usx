import config from '../config.json';
import { buildArgTypes, createDjangoStory } from '../../../../usx-stories/src/utils/storyHelpers.jsx';
import { storyDefs } from './Villain.React.stories.jsx';

export default {
  id: 'django-uswds-villain', title: 'Components/Layout & Page Structure/Villain',
  tags: ['USWDS', 'autodocs'],
  argTypes: buildArgTypes(config.props || {}),
  excludeStories: [],
};

const createStory = createDjangoStory({ componentName: 'villain' });

export const Default = createStory(storyDefs.Default);
export const WithoutCallout = { ...createStory(storyDefs.WithoutCallout), name: 'Without callout' };
export const WithoutButton = { ...createStory(storyDefs.WithoutButton), name: 'Without button' };
