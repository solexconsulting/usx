import { partStory } from '../../chat/stories/ChatPartStory.jsx';
import React from 'react';
import Component from '../ChatHistory';
import config from '../config.json';
import { buildArgTypes, componentInit } from '../../../../usx-stories/src/utils/storyHelpers.jsx';
export const storyDefs = {
  Default: { hasMore: true },
  Loading: { hasMore: true, loading: true },
  Error: { hasMore: true, error: 'Try loading again.' },
  Beginning: { hasMore: false },
};
export default {
  id: 'react-usx-chat-history', title: 'Components/Actions & Interaction/Chat/History',
  tags: ['USX'],
  decorators: componentInit('popover', 'chat'),
  component: Component,
  excludeStories: ['storyDefs'],
  argTypes: buildArgTypes(config.props),
};
export const Default = partStory(Component, 'chat-history', storyDefs.Default, {
  exampleId: 'history-default',
});
export const Loading = partStory(Component, 'chat-history', storyDefs.Loading, {
  exampleId: 'history-loading',
});
export const Error = partStory(Component, 'chat-history', storyDefs.Error, {
  exampleId: 'history-error',
});
export const Beginning = partStory(Component, 'chat-history', storyDefs.Beginning, {
  exampleId: 'history-beginning',
});
