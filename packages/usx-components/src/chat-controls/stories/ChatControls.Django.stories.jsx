import { componentInit } from '../../../../usx-stories/src/utils/storyHelpers.jsx';
import { djangoPartStory } from '../../chat/stories/ChatPartStory.jsx';
import * as stories from './ChatControls.React.stories.jsx';
export default {
  id: 'django-usx-chat-controls', title: 'Components/Actions & Interaction/Chat/Controls',
  tags: ['USX'],
  decorators: componentInit('popover', 'chat'),
  parameters: {
    docs: {
      description: {
        component:
          'Suggested questions, choice buttons, and a custom controls slot. Place this list item inside the transcript. Interaction is owned by the parent Chat enhancement.',
      },
    },
  },
};
export const Default = djangoPartStory('chat-controls', stories.Default);
export const CustomControls = djangoPartStory('chat-controls', stories.CustomControls);
export const Choices = djangoPartStory('chat-controls', stories.Choices);
export const Disabled = djangoPartStory('chat-controls', stories.Disabled);
