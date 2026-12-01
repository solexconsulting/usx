import config from '../../../../usx-react/src/components/card-group/config.json';
import { buildArgTypes, createDjangoStory, componentInit } from '../../utils/storyHelpers.jsx';
import { storyDefs } from './CardGroup.React.stories.jsx';

const generatedArgTypes = buildArgTypes(config.props || {});

export default {
  title: 'Django/USWDS/CardGroup',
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
