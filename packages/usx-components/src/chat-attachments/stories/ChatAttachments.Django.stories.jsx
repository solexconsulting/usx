import { buildArgTypes, createDjangoStory } from '../../../../usx-stories/src/utils/storyHelpers.jsx';
import config from '../config.json';
import meta, { storyDefs } from './ChatAttachments.React.stories.jsx';

export default {
  id: 'django-usx-chat-attachments', title: 'Components/Actions & Interaction/Chat/Attachments',
  tags: ['USX', 'autodocs'],
  argTypes: buildArgTypes(config.props),
  parameters: meta.parameters,
};

export const Default = {
  ...createDjangoStory({ componentName: 'chat-attachments' })(storyDefs.Default),
  name: 'Attachments',
};
