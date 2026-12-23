import config from '../config.json';
import { buildArgTypes, createDjangoStory } from '../../../../usx-stories/src/utils/storyHelpers.jsx';
import { storyDefs } from './PaginationSummary.React.stories.jsx';

export default {
  id: 'django-uswds-pagination-summary', title: 'Components/Navigation/Pagination/Summary',
  tags: ['USWDS', 'autodocs'],
  argTypes: buildArgTypes(config.props),
};

const createStory = createDjangoStory({ componentName: 'pagination-summary' });

export const Default = createStory(storyDefs.Default);
export const Empty = createStory(storyDefs.Empty);
export const LastPage = createStory(storyDefs.LastPage);
