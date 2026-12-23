import config from '../config.json';
import { buildArgTypes, createDjangoStory } from '../../../../usx-stories/src/utils/storyHelpers.jsx';
import { storyDefs } from './MemorableDate.React.stories.jsx';

const generatedArgTypes = buildArgTypes(config.props || {});

export default {
  id: 'django-uswds-memorabledate', title: 'Components/Forms/MemorableDate',
  tags: ['USWDS', 'autodocs'],
  argTypes: generatedArgTypes,
};

const createStory = createDjangoStory({ componentName: 'memorable-date' });

export const Default = createStory(storyDefs.Default);
export const Disabled = createStory(storyDefs.Disabled);
export const AriaDisabled = createStory(storyDefs.AriaDisabled);
export const Required = createStory(storyDefs.Required);
export const WithDefaultValues = createStory(storyDefs.WithDefaultValues);
export const WithError = createStory(storyDefs.WithError);

export const WithValues = createStory(storyDefs.WithValues);
