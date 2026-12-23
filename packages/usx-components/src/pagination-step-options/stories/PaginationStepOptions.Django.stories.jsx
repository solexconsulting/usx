import config from '../config.json';
import { buildArgTypes, createDjangoStory } from '../../../../usx-stories/src/utils/storyHelpers.jsx';
import { storyDefs } from './PaginationStepOptions.React.stories.jsx';

export default {
  id: 'django-uswds-pagination-step-options', title: 'Components/Navigation/Pagination/Step Options',
  tags: ['USWDS', 'autodocs'],
  argTypes: buildArgTypes(config.props),
};

const createStory = createDjangoStory({ componentName: 'pagination-step-options' });

export const Default = createStory(storyDefs.Default);
export const Custom = createStory(storyDefs.Custom);
