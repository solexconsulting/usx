import config from '../config.json';
import { buildArgTypes, componentInit, createDjangoStory } from '../../../../usx-stories/src/utils/storyHelpers.jsx';
import { storyDefs } from './Pagination.React.stories.jsx';
import { consumerSetup } from '../../../../usx-stories/src/utils/consumerSetup.jsx';
import { useDjangoRenderedHtml } from '../../../../usx-stories/src/utils/djangoComponent.js';
import BackendResults from './BackendResults.jsx';
import React from 'react';

export default {
  id: 'django-uswds-pagination', title: 'Components/Navigation/Pagination',
  tags: ['USWDS', 'autodocs'],
  decorators: componentInit('pagination'),
  argTypes: buildArgTypes(config.props || {}),
};

const createStory = createDjangoStory({ componentName: 'pagination' });
const allowedPropNames = new Set(Object.keys(config.props || {}));
const toDjangoArgs = (args) => Object.fromEntries(
  Object.entries(args).filter(([key]) => allowedPropNames.has(key))
);

export const Default = createStory(toDjangoArgs(storyDefs.Default));
const eventStory = createStory(toDjangoArgs(storyDefs.EventLinks));
export const EventLinks = {
  ...eventStory,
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

function HashLinksStory(args) {
  const { html, error } = useDjangoRenderedHtml('pagination', toDjangoArgs(args));
  if (error)
    return (
      <div className="usa-error-message usx-error-message">Error rendering component: {error}</div>
    );
  return (
    <div className="pagination-hash-example">
      <div dangerouslySetInnerHTML={{ __html: html }} />
      {[1, 2, 3].map((page) => (
        <div id={`pagination-hash-page-${page}`} key={page}>
          Page {page} content
        </div>
      ))}
    </div>
  );
}

export const HashLinks = {
  args: storyDefs.HashLinks,
  render: (args) => <HashLinksStory {...args} />,
  parameters: { docs: { description: { story: 'Native fragment links navigate to matching page sections without any Pagination JavaScript.' } } },
};

const backendPager = createStory({});
export const AsyncResults = {
  args: storyDefs.AsyncResults,
  render: (args) => <BackendResults args={args} renderPager={(props) => backendPager.render(toDjangoArgs(props))} />,
  parameters: { docs: { description: { story: 'The host cancels the page-change event, fetches a page of cards, and renders the updated pager through Django.' } } },
};

export const Unbounded = createStory(toDjangoArgs(storyDefs.Unbounded));
export const NoStepOptions = createStory(toDjangoArgs(storyDefs.NoStepOptions));
export const NavigationOnly = createStory(toDjangoArgs(storyDefs.NavigationOnly));
export const SpanishLocale = createStory(toDjangoArgs(storyDefs.SpanishLocale));
export const FewPages = createStory(toDjangoArgs(storyDefs.FewPages));
export const SinglePage = createStory(toDjangoArgs(storyDefs.SinglePage));
export const NoResults = createStory(toDjangoArgs(storyDefs.NoResults));
export const FirstPage = createStory(toDjangoArgs(storyDefs.FirstPage));
export const LastPage = createStory(toDjangoArgs(storyDefs.LastPage));
export const ArrowsOnly = createStory(toDjangoArgs(storyDefs.ArrowsOnly));
export const ArrowsOnlyNoExtras = {
  ...createStory(toDjangoArgs(storyDefs.ArrowsOnlyNoExtras)),
  name: 'Arrows Only (no summary or step options)',
};
export const IconOnlyArrows = createStory(toDjangoArgs(storyDefs.IconOnlyArrows));
export const WithSummaryAndStepOptions = createStory(toDjangoArgs(storyDefs.WithSummaryAndStepOptions));
