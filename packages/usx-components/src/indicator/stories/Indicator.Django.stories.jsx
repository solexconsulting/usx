import config from '../config.json';
import { buildArgTypes, createDjangoStory } from '../../../../usx-stories/src/utils/storyHelpers.jsx';
import { storyDefs } from './Indicator.React.stories.jsx';

export default {
  id: 'django-usx-indicator', title: 'Components/Feedback & Status/Indicator',
  tags: ['USX', 'autodocs'],
  argTypes: buildArgTypes(config.props || {}),
};

const createStory = createDjangoStory({ componentName: 'indicator' });

export const Default = createStory(storyDefs.Default);
export const TagIndicator = createStory(storyDefs.TagIndicator);
export const ForButton = createStory(storyDefs.ForButton);
export const Ping = createStory(storyDefs.Ping);
export const AllPositions = createStory(storyDefs.AllPositions);
