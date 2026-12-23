import config from '../config.json';
import { buildArgTypes, createDjangoStory } from '../../../../usx-stories/src/utils/storyHelpers.jsx';
import { storyDefs } from './ProcessList.React.stories.jsx';

export default {
  id: 'django-uswds-processlist', title: 'Components/Data & Content/ProcessList',
  tags: ['USWDS', 'autodocs'],
  argTypes: buildArgTypes(config.props || {}),
};

const createStory = createDjangoStory({ componentName: 'process-list' });

export const Default = createStory(storyDefs.Default);
export const HeadingOnly = createStory(storyDefs.HeadingOnly);
export const CustomSizing = createStory(storyDefs.CustomSizing);
