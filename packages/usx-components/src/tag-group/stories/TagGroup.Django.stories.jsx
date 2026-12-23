import config from '../config.json';
import { buildArgTypes, createDjangoStory } from '../../../../usx-stories/src/utils/storyHelpers.jsx';
import { storyDefs } from './TagGroup.React.stories.jsx';

const generatedArgTypes = buildArgTypes(config.props || {});

export default {
  id: 'django-uswds-inspired-taggroup', title: 'Components/Data & Content/TagGroup',
  tags: ['USWDS-Inspired', 'autodocs'],
  argTypes: generatedArgTypes,
  excludeStories: [],
};

const createStory = createDjangoStory({ componentName: 'tag-group' });

export const Default = createStory(storyDefs.Default);
export const Big = createStory(storyDefs.Big);
export const WithTooltips = createStory(storyDefs.WithTooltips);
