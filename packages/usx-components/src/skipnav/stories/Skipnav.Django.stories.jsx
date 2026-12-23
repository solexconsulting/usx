import config from '../config.json';
import { buildArgTypes, createDjangoStory } from '../../../../usx-stories/src/utils/storyHelpers.jsx';
import { storyDefs, renderWithTarget } from './Skipnav.React.stories.jsx';

const generatedArgTypes = buildArgTypes(config.props || {});

export default {
  id: 'django-uswds-skipnav', title: 'Components/Navigation/Skipnav',
  tags: ['USWDS', 'autodocs'],
  argTypes: generatedArgTypes,
  excludeStories: [],
};

const createStory = createDjangoStory({ componentName: 'skipnav' });

const createTargetStory = (args, targetId) => {
  const story = createStory(args);
  return { ...story, render: (storyArgs) => renderWithTarget(story.render(storyArgs), targetId) };
};

export const Default = createTargetStory(storyDefs.Default, 'custom-target-1');
export const CustomChildren = createTargetStory(storyDefs.CustomChildren, 'custom-target-2');
