import dataTableMeta, { storyDefs } from './DataTable.React.stories.jsx';

export default { ...dataTableMeta, id: 'react-usx-datatable-grouping', title: 'Components/Data & Content/DataTable/Grouping', tags: ['USX'] };

export const GroupedRows = { args: storyDefs.GroupedRows };
export const GroupedCollapsedByDefault = {
  name: 'Grouped (collapsed)',
  args: storyDefs.GroupedCollapsedByDefault,
};
export const GroupedMatrix = { args: storyDefs.GroupedMatrix };
