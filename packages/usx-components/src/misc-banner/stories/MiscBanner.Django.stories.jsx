import config from '../config.json';
import { buildArgTypes, createDjangoStory } from '../../../../usx-stories/src/utils/storyHelpers.jsx';
import { storyDefs } from './MiscBanner.React.stories.jsx';

export default {
  id: 'django-usx-miscbanner', title: 'Components/Layout & Page Structure/MiscBanner',
  tags: ['USX', 'autodocs'],
  argTypes: buildArgTypes(config.props || {}),
};

const createStory = createDjangoStory({ componentName: 'misc-banner' });

export const Default = createStory(storyDefs.Default);
export const Primary = createStory(storyDefs.Primary);
export const Beta = createStory(storyDefs.Beta);
export const Dev = createStory(storyDefs.Dev);
export const TestStaging = createStory(storyDefs.TestStaging);
export const NoLinks = createStory(storyDefs.NoLinks);
export const Badgeless = createStory(storyDefs.Badgeless);
