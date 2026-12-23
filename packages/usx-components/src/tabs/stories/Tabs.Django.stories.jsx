import config from '../config.json';
import { buildArgTypes, componentInit, createDjangoStory } from '../../../../usx-stories/src/utils/storyHelpers.jsx';
import { storyDefs } from './Tabs.React.stories.jsx';

export default {
  id: 'django-usx-tabs', title: 'Components/Navigation/Tabs',
  tags: ['USX', 'autodocs'],
  argTypes: buildArgTypes(config.props || {}),
  decorators: [...componentInit('tabs')],
};

const createStory = createDjangoStory({ componentName: 'tabs' });

export const Default = createStory(storyDefs.Default);
export const Unenhanced = createStory(storyDefs.Unenhanced);
export const HeadingLevel = createStory(storyDefs.HeadingLevel);
export const RichContent = createStory(storyDefs.RichContent);
export const LongLabels = createStory(storyDefs.LongLabels);
export const VeryLongLabels = createStory(storyDefs.VeryLongLabels);
export const TwelveTabs = createStory(storyDefs.TwelveTabs);
export const TwelveTabsScrolling = createStory(storyDefs.TwelveTabsScrolling);
