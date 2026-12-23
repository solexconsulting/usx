import config from '../config.json';
import { buildArgTypes, createDjangoStory, componentInit } from '../../../../usx-stories/src/utils/storyHelpers.jsx';
import { storyDefs } from './CardGroup.React.stories.jsx';

const generatedArgTypes = buildArgTypes(config.props || {});

export default {
  id: 'django-uswds-cardgroup', title: 'Components/Data & Content/CardGroup',
  tags: ['USWDS', 'autodocs'],
  argTypes: generatedArgTypes,
  excludeStories: [],
  decorators: [...componentInit('carousel')],
};

const createStory = createDjangoStory({ componentName: 'card-group' });

export const Default = createStory(storyDefs.Default);
export const HeadingLevel = createStory(storyDefs.HeadingLevel);
export const FlagLayout = createStory(storyDefs.FlagLayout);
export const WithTags = createStory(storyDefs.WithTags);
