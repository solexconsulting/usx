import dataTableMeta from './DataTable.Django.stories.jsx';
import { storyDefs } from './DataTable.React.stories.jsx';
import { createDjangoStory } from '../../../../usx-stories/src/utils/storyHelpers.jsx';

export default { ...dataTableMeta, id: 'django-usx-datatable-grouping', title: 'Components/Data & Content/DataTable/Grouping', tags: ['USX'] };

const createStory = createDjangoStory({ componentName: 'data-table' });

export const GroupedRows = createStory(storyDefs.GroupedRows);
export const GroupedCollapsedByDefault = {
  name: 'Grouped (collapsed)',
  ...createStory(storyDefs.GroupedCollapsedByDefault),
};
export const GroupedMatrix = createStory(storyDefs.GroupedMatrix);
