import config from '../../../../usx-react/src/components/pagination/config.json';
import React from 'react';
import Pagination from '../../../../usx-react/src/components/pagination/Pagination.tsx';
import BackendResults from './BackendResults.jsx';
import { componentInit } from '../../utils/storyHelpers.jsx';
import { consumerSetup } from '../../utils/consumerSetup.jsx';

export default {
  title: 'React/USWDS/Pagination',
  component: Pagination,
  tags: ['USWDS', 'autodocs'],
  excludeStories: ['storyDefs'],
  decorators: componentInit('pagination'),
  argTypes: {
    totalItems: { control: 'number' },
    initialPage: { control: 'number' },
    initialPageSize: { control: 'number' },
    unbounded: { control: 'boolean' },
    showStepOptions: { control: 'boolean' },
    showSummary: { control: 'boolean' },
    prevLabel: { control: 'text' },
    nextLabel: { control: 'text' },
    itemLabel: { control: 'object' },
  },
};

// ── Exportable story definitions (reused by Django stories) ───────────────

export const storyDefs = {
  Default: config.default,
  EventLinks: {
    totalItems: 100,
    initialPage: 2,
    initialPageSize: 10,
    currentPage: 2,
  },
  HashLinks: {
    totalItems: 30,
    initialPage: 1,
    initialPageSize: 10,
    currentPage: 1,
    pageUrlPrefix: '#pagination-hash-page-',
  },
  AsyncResults: {
    totalItems: 8,
    currentPage: 1,
    pageSize: 2,
    pageSizeOptions: [2, 4, 8],
    itemLabel: { singular: 'card', plural: 'cards' },
    pageUrlPrefix: '?page=',
  },
  Unbounded: {
    unbounded: true,
    initialPage: 5,
    showSummary: false,
    currentPage: 5,
    pageUrlPrefix: '?page=',
  },
  NoStepOptions: {
    totalItems: 100,
    initialPage: 3,
    showStepOptions: false,
    initialPageSize: 10,
    currentPage: 3,
    pageUrlPrefix: '?page=',
  },
  NavigationOnly: {
    totalItems: 100,
    initialPage: 5,
    showStepOptions: false,
    showSummary: false,
    initialPageSize: 10,
    currentPage: 5,
    pageUrlPrefix: '?page=',
  },
  SpanishLocale: {
    totalItems: 240,
    initialPage: 10,
    initialPageSize: 10,
    currentPage: 10,
    pageUrlPrefix: '?pagina=',
    ariaLabel: 'Paginación',
    prevLabel: 'Anterior',
    nextLabel: 'Siguiente',
    itemLabel: { singular: 'elemento', plural: 'elementos' },
    showSummary: true,
  },
  FewPages: {
    totalItems: 25,
    initialPage: 1,
    initialPageSize: 10,
    currentPage: 1,
    pageUrlPrefix: '?page=',
  },
  SinglePage: {
    totalItems: 8,
    currentPage: 1,
    pageSize: 10,
  },
  NoResults: {
    totalItems: 0,
    currentPage: 1,
    pageSize: 10,
  },
  FirstPage: {
    totalItems: 240,
    initialPage: 1,
    initialPageSize: 10,
    currentPage: 1,
    pageUrlPrefix: '?page=',
  },
  LastPage: {
    totalItems: 100,
    initialPage: 10,
    initialPageSize: 10,
    currentPage: 10,
    pageUrlPrefix: '?page=',
  },
  ArrowsOnly: {
    totalItems: 100,
    initialPage: 5,
    initialPageSize: 10,
    currentPage: 5,
    pageUrlPrefix: '?page=',
    arrowsOnly: true,
  },
  ArrowsOnlyNoExtras: {
    totalItems: 100,
    initialPage: 5,
    initialPageSize: 10,
    currentPage: 5,
    pageUrlPrefix: '?page=',
    arrowsOnly: true,
    showSummary: false,
    showStepOptions: false,
  },
  IconOnlyArrows: {
    totalItems: 240,
    initialPage: 10,
    initialPageSize: 10,
    currentPage: 10,
    pageUrlPrefix: '?page=',
    hideLinkText: true,
  },
  WithSummaryAndStepOptions: {
    totalItems: 240,
    initialPage: 10,
    initialPageSize: 10,
    currentPage: 10,
    pageUrlPrefix: '?page=',
    showSummary: true,
    showStepOptions: true,
    pageSize: 10,
    pageSizeOptions: [10, 25, 50, 100],
  },
};

for (const [key, def] of Object.entries(storyDefs)) {
  def.stepOptionsId = `pagination-${key.replace(/([a-z])([A-Z])/g, '$1-$2').toLowerCase()}-step-options`;
}

// ── Full component stories ─────────────────────────────────────────────────

export const Default = {
  args: storyDefs.Default,
};

export const EventLinks = {
  args: storyDefs.EventLinks,
  decorators: [
    consumerSetup((root) => {
      const request = (event) => {
        event.preventDefault();
        window.exampleEventTrigger?.(`Page ${event.detail.page}`);
      };
      root.addEventListener('usx:pagination:page-change', request);
      return () => root.removeEventListener('usx:pagination:page-change', request);
    }),
  ],
};

export const HashLinks = {
  args: storyDefs.HashLinks,
  render: (args) => (
    <div className="pagination-hash-example">
      <div><Pagination {...args} /></div>
      {[1, 2, 3].map((page) => (
        <div id={`pagination-hash-page-${page}`} key={page}>Page {page} content</div>
      ))}
    </div>
  ),
  parameters: { docs: { description: { story: 'Native fragment links navigate to matching page sections without any Pagination JavaScript.' } } },
};

export const AsyncResults = {
  args: storyDefs.AsyncResults,
  render: (args) => <BackendResults args={args} renderPager={(props) => <Pagination {...props} />} />,
  parameters: { docs: { description: { story: 'The host cancels the page-change event, fetches a page of cards, and renders the new page and page size.' } } },
};

export const Unbounded = {
  args: storyDefs.Unbounded,
};

export const NoStepOptions = {
  args: storyDefs.NoStepOptions,
};

export const NavigationOnly = {
  args: storyDefs.NavigationOnly,
};

export const SpanishLocale = {
  args: storyDefs.SpanishLocale,
};

export const FewPages = {
  args: storyDefs.FewPages,
};

export const SinglePage = {
  args: storyDefs.SinglePage,
};

export const NoResults = {
  args: storyDefs.NoResults,
};

export const FirstPage = {
  args: storyDefs.FirstPage,
};

export const LastPage = {
  args: storyDefs.LastPage,
};

export const ArrowsOnly = {
  args: storyDefs.ArrowsOnly,
};

export const ArrowsOnlyNoExtras = {
  name: 'Arrows Only (no summary or step options)',
  args: storyDefs.ArrowsOnlyNoExtras,
};

export const IconOnlyArrows = {
  args: storyDefs.IconOnlyArrows,
};

export const WithSummaryAndStepOptions = {
  args: storyDefs.WithSummaryAndStepOptions,
};
