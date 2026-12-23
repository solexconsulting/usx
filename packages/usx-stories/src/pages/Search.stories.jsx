import React from 'react';
import ExampleFrame from './ExampleFrame.jsx';
import { SearchResultsPattern, programs } from '../patterns/SearchResults.jsx';

export default {
  id: 'examples-data-display', title: 'Pages/Data Display',
  parameters: { layout: 'fullscreen' },
  render: (args) => (
    <ExampleFrame target="search-results-content">
      <SearchResultsPattern key={args.state} sidebar {...args} />
    </ExampleFrame>
  ),
};

export const SearchResults = { args: { state: 'normal' } };
export const FundingPrograms = {
  args: { records: programs, advanced: true, title: 'Search funding programs' },
};
