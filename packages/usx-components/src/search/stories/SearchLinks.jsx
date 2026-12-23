import React from 'react';

export function withSearchLinks(Story, context) {
  if (context.viewMode !== 'story') return <Story />;
  return (
    <>
      <Story />
      <nav aria-label="Related search examples" className="display-flex flex-gap-2 margin-top-4">
        <a target="_top" href="./?path=/story/patterns-search-results--normal">See the pattern</a>
        <a target="_top" href="./?path=/story/examples-data-display--funding-programs">See the full page</a>
      </nav>
    </>
  );
}
