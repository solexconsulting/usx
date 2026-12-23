import dataTableMeta from './DataTable.Django.stories.jsx';
import { storyDefs } from './DataTable.React.stories.jsx';
import { createDjangoStory } from '../../../../usx-stories/src/utils/storyHelpers.jsx';

export default { ...dataTableMeta, id: 'django-usx-datatable-footers', title: 'Components/Data & Content/DataTable/Footers', tags: ['USX'] };

const createStory = createDjangoStory({ componentName: 'data-table' });

export const Footer = { name: 'Population total', ...createStory(storyDefs.Footer) };
export const FooterStatic = { name: 'Published total', ...createStory(storyDefs.FooterStatic) };
export const FooterStatistics = {
  name: 'Summary statistics',
  ...createStory(storyDefs.FooterStatistics),
};
export const FooterCount = { name: 'Record count', ...createStory(storyDefs.FooterCount) };
