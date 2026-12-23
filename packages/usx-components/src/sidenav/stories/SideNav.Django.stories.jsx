import config from '../config.json';
import { buildArgTypes, createDjangoStory } from '../../../../usx-stories/src/utils/storyHelpers.jsx';
import { storyDefs } from './SideNav.React.stories.jsx';

const generatedArgTypes = buildArgTypes(config.props || {});

export default {
  id: 'django-uswds-sidenav', title: 'Components/Navigation/SideNav',
  tags: ['USWDS', 'autodocs'],
  argTypes: generatedArgTypes,
  excludeStories: [],
};

const createStory = createDjangoStory({ componentName: 'sidenav' });

export const Default = createStory(storyDefs.Default);
export const WithSublist = createStory(storyDefs.WithSublist);
export const Nested = createStory(storyDefs.Nested);
