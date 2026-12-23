import config from '../config.json';
import { buildArgTypes, createDjangoStory } from '../../../../usx-stories/src/utils/storyHelpers.jsx';
import { storyDefs } from './Breadcrumb.React.stories.jsx';

const generatedArgTypes = buildArgTypes(config.props || {});

export default {
  id: 'django-uswds-breadcrumb', title: 'Components/Navigation/Breadcrumb',
  tags: ['USWDS', 'autodocs'],
  argTypes: generatedArgTypes,
  excludeStories: [],
};

const createStory = createDjangoStory({ componentName: 'breadcrumb' });

export const Default = createStory(storyDefs.Default);
export const WithRdfa = createStory(storyDefs.WithRdfa);
export const Wrap = createStory(storyDefs.Wrap);
export const WithClassName = createStory(storyDefs.WithClassName);
export const Empty = createStory(storyDefs.Empty);
