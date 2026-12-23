import config from '../config.json';
import { buildArgTypes, createDjangoStory } from '../../../../usx-stories/src/utils/storyHelpers.jsx';
import { storyDefs } from './ErrorMessage.React.stories.jsx';

const generatedArgTypes = buildArgTypes(config.props || {});

export default {
  id: 'django-uswds-errormessage', title: 'Components/Forms/ErrorMessage',
  tags: ['USWDS', 'autodocs'],
  argTypes: generatedArgTypes,
  excludeStories: [],
};

const createStory = createDjangoStory({ componentName: 'error-message' });

export const Default = createStory(storyDefs.Default);
export const WithCustomClass = createStory(storyDefs.WithCustomClass);
