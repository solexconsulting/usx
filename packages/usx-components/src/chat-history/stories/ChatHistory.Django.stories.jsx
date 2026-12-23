import { componentInit } from '../../../../usx-stories/src/utils/storyHelpers.jsx';
import { djangoPartStory } from '../../chat/stories/ChatPartStory.jsx';
import * as stories from './ChatHistory.React.stories.jsx';
export default {
  id: 'django-usx-chat-history', title: 'Components/Actions & Interaction/Chat/History',
  tags: ['USX'],
  decorators: componentInit('popover', 'chat'),
};
export const Default = djangoPartStory('chat-history', stories.Default);
export const Loading = djangoPartStory('chat-history', stories.Loading);
export const Error = djangoPartStory('chat-history', stories.Error);
export const Beginning = djangoPartStory('chat-history', stories.Beginning);
