import config from '../config.json';
import { buildArgTypes, createDjangoStory } from '../../../../usx-stories/src/utils/storyHelpers.jsx';
import { storyDefs } from './List.React.stories.jsx';

const generatedArgTypes = buildArgTypes(config.props || {});

export default {
  id: 'django-uswds-list', title: 'Components/Data & Content/List',
  tags: ['USWDS', 'autodocs'],
  argTypes: generatedArgTypes,
};

const createStory = createDjangoStory({ componentName: 'list' });

export const Default = createStory(storyDefs.Default);
export const Ordered = createStory(storyDefs.Ordered);
export const Unstyled = createStory(storyDefs.Unstyled);
export const Captioned = createStory(storyDefs.Captioned);
Captioned.tags = ['USX'];
export const CaptionedOrdered = createStory(storyDefs.CaptionedOrdered);
CaptionedOrdered.tags = ['USX'];
export const Nested = createStory(storyDefs.Nested);
