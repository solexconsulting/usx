import { componentInit } from '../../../../usx-stories/src/utils/storyHelpers.jsx';
import { djangoPartStory } from '../../chat/stories/ChatPartStory.jsx';
import * as stories from './ChatBubble.React.stories.jsx';
export default {
  id: 'django-usx-chat-bubble', title: 'Components/Actions & Interaction/Chat/Bubble',
  tags: ['USX'],
  decorators: componentInit('popover', 'chat'),
  parameters: {
    docs: {
      description: {
        component:
          'Message content, safe text formatting, attachments, and existing reaction counts. Compose inside ChatMessage for identity, alignment, and actions.',
      },
    },
  },
};
export const Default = djangoPartStory('chat-bubble', stories.Default);
export const Formatted = djangoPartStory('chat-bubble', stories.Formatted);
export const Attachments = djangoPartStory('chat-bubble', stories.Attachments);
export const Reactions = djangoPartStory('chat-bubble', stories.Reactions);
export const RichContent = djangoPartStory('chat-bubble', stories.RichContent);
