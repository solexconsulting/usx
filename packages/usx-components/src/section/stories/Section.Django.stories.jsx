import config from '../config.json';
import { buildArgTypes, createDjangoStory } from '../../../../usx-stories/src/utils/storyHelpers.jsx';
import { storyDefs } from './Section.React.stories.jsx';

export default {
  id: 'django-usx-section', title: 'Components/Layout & Page Structure/Section',
  tags: ['USX', 'autodocs'],
  argTypes: buildArgTypes(config.props || {}),
  excludeStories: [],
};

const createStory = createDjangoStory({ componentName: 'section' });

export const Default = createStory(storyDefs.Default);
export const WithoutTitle = createStory(storyDefs.WithoutTitle);
export const WithAdditionalClasses = createStory(storyDefs.WithAdditionalClasses);

export const WithHeadingAs = createStory(storyDefs.WithHeadingAs);
export const WithActions = createStory(storyDefs.WithActions);
export const WithCenterAlignedActions = createStory(storyDefs.WithCenterAlignedActions);
export const ActionsWithoutTitle = createStory(storyDefs.ActionsWithoutTitle);

export const HeadingH1 = { ...createStory(storyDefs.HeadingH1), name: 'Heading H1' };
export const HeadingH2 = { ...createStory(storyDefs.HeadingH2), name: 'Heading H2' };
export const HeadingH3 = { ...createStory(storyDefs.HeadingH3), name: 'Heading H3' };
export const HeadingH4 = { ...createStory(storyDefs.HeadingH4), name: 'Heading H4' };
export const HeadingH5 = { ...createStory(storyDefs.HeadingH5), name: 'Heading H5' };
export const HeadingH6 = { ...createStory(storyDefs.HeadingH6), name: 'Heading H6' };
