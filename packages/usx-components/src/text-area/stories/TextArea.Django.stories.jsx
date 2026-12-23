import ReactMeta, { storyDefs } from './TextArea.React.stories.jsx';
import { createDjangoStory } from '../../../../usx-stories/src/utils/storyHelpers.jsx';

export default {
  id: 'django-uswds-textarea', title: 'Components/Forms/TextArea',
  tags: ['USWDS', 'autodocs'],
  argTypes: ReactMeta.argTypes,
  parameters: {
    renderer: 'django',
    docs: {
      description: {
        component: 'Django TextArea component - consumes React storyDefs',
      },
    },
  },
};

const createStory = createDjangoStory({ componentName: 'text-area' });

export const Default = createStory(storyDefs.Default);
export const WithHint = createStory(storyDefs.WithHint);
export const Required = createStory(storyDefs.Required);
export const ScreenReaderOnlyLabel = createStory(storyDefs.ScreenReaderOnlyLabel);
export const ErrorState = createStory(storyDefs.ErrorState);
export const ErrorStateNoMessage = createStory(storyDefs.ErrorStateNoMessage);
export const SuccessState = createStory(storyDefs.SuccessState);
export const SuccessStateNoMessage = createStory(storyDefs.SuccessStateNoMessage);
export const Disabled = createStory(storyDefs.Disabled);

export const Value = createStory(storyDefs.Value);
export const DefaultValue = createStory(storyDefs.DefaultValue);
