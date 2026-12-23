import { componentInit, buildArgTypes } from '../../../../usx-stories/src/utils/storyHelpers.jsx';
import config from '../config.json';
import { djangoPartStory } from '../../chat/stories/ChatPartStory.jsx';
import * as stories from './ChatComposer.React.stories.jsx';
export default {
  id: 'django-usx-chat-composer', title: 'Components/Actions & Interaction/Chat/Composer',
  tags: ['USX', 'autodocs'],
  decorators: componentInit('popover', 'chat'),
  argTypes: buildArgTypes(config.props),
};

export const Default = djangoPartStory('chat-composer', stories.Default);
export const WithFormatting = djangoPartStory('chat-composer', stories.WithFormatting);
export const WithAttachmentsAndEmoji = djangoPartStory(
  'chat-composer',
  stories.WithAttachmentsAndEmoji
);
export const ThreadReply = djangoPartStory('chat-composer', stories.ThreadReply);
export const GroupMessage = djangoPartStory('chat-composer', stories.GroupMessage);
