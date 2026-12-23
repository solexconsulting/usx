import { createDjangoStory } from '../../../../usx-stories/src/utils/storyHelpers.jsx';
import { storyDefs, Linked as ReactLinked } from './ChatContext.React.stories.jsx';
export default { id: 'django-usx-chat-context', title: 'Components/Actions & Interaction/Chat/Context', tags: ['USX'] };
const story = createDjangoStory({ componentName: 'chat-context' });
export const Default = story(storyDefs.Default);
export const Linked = createDjangoStory({
  componentName: 'chat-context',
  renderTree: ReactLinked.render,
})(storyDefs.Linked);
