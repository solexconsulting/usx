import config from '../config.json';
import { buildArgTypes, createDjangoStory } from '../../../../usx-stories/src/utils/storyHelpers.jsx';
import { storyDefs } from './{{Name}}.React.stories.jsx';

export default {
  id: 'django-usx-{{kebab}}',
  title: 'Components/{{group}}/{{Name}}',
  tags: ['USX', 'autodocs'],
  argTypes: buildArgTypes(config.props || {}),
};

const createStory = createDjangoStory({ componentName: '{{kebab}}' });

export const Default = createStory(storyDefs.Default);
