import React from 'react';
import ReactMeta, { backendStoryProps, storyDefs, useBackendStory } from './DataTable.React.stories.jsx';
import { componentInit, createDjangoStory } from '../../../../usx-stories/src/utils/storyHelpers.jsx';

export default {
  excludeStories: ['Unenhanced', 'BackendDjangoTable'],
  id: 'django-usx-datatable', title: 'Components/Data & Content/DataTable',
  tags: ['USX', 'autodocs'],
  argTypes: ReactMeta.argTypes,
  decorators: componentInit('dataTable'),
  parameters: {
    renderer: 'django',
    docs: {
      description: {
        component: 'Django DataTable component - consumes React storyDefs',
      },
    },
  },
};

const createStory = createDjangoStory({ componentName: 'data-table' });

export const Default = createStory(storyDefs.Default);
export const Unenhanced = { ...createStory(storyDefs.Unenhanced), parameters: { docs: { description: { story: 'Every row and header is rendered before JavaScript runs. Without USX enhancement, search is hidden, sorting and pagination are unavailable, and the rows remain readable in source order.' } } } };
export const Striped = createStory(storyDefs.Striped);
export const Borderless = createStory(storyDefs.Borderless);
export const Compact = createStory(storyDefs.Compact);
export const SpanningCells = createStory(storyDefs.SpanningCells);
export const SearchablePaginated = createStory(storyDefs.SearchablePaginated);
export const RowDetails = createStory({
  ...storyDefs.RowDetails,
  data: storyDefs.RowDetails.data.map((row) => ({ ...row, detail: `${row.name} is in the ${row.region} region.` })),
  rowDetails: { enabled: true },
  rowDetailField: 'detail',
});

const backendStory = createStory(backendStoryProps({ query: '', page: 1, pageSize: 2 }));

export function BackendDjangoTable() {
  return backendStory.render(backendStoryProps(useBackendStory()));
}

export const BackendSearchAndPagination = {
  ...backendStory,
  name: 'Backend Search and Pagination',
  parameters: { ...backendStory.parameters, docs: { description: { story: 'The host listens for search and page-change events and requests updated Django markup for each result page.' } } },
  render: () => <BackendDjangoTable />,
};
