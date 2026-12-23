
import config from '../config.json';
import { buildArgTypes, createDjangoStory } from '../../../../usx-stories/src/utils/storyHelpers.jsx';
import { storyDefs } from './Collection.React.stories.jsx';

export default {
  id: 'django-uswds-collection', title: 'Components/Data & Content/Collection',
  tags: ['USWDS', 'autodocs'],
  argTypes: buildArgTypes(config.props || {}),
};

const createStory = createDjangoStory({ componentName: 'collection' });

export const Default = createStory(storyDefs.Default);
export const WithThumbnail = createStory(storyDefs.WithThumbnail);
export const Calendar = createStory(storyDefs.Calendar);
export const Condensed = createStory(storyDefs.Condensed);
