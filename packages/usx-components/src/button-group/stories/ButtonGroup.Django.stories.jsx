import config from '../config.json';
import { buildArgTypes, createDjangoStory } from '../../../../usx-stories/src/utils/storyHelpers.jsx';
import { storyDefs } from './ButtonGroup.React.stories.jsx';

const generatedArgTypes = buildArgTypes(config.props || {});

export default {
  id: 'django-uswds-buttongroup', title: 'Components/Actions & Interaction/ButtonGroup',
  tags: ['USWDS', 'autodocs'],
  argTypes: generatedArgTypes,
  excludeStories: [],
};

const createStory = createDjangoStory({ componentName: 'button-group' });

export const Default = createStory(storyDefs.Default);
export const Icons = createStory(storyDefs.Icons);
export const SegmentedIcons = createStory(storyDefs.SegmentedIcons);
export const SegmentedSecondary = createStory(storyDefs.SegmentedSecondary);
export const SegmentedAccentCool = createStory(storyDefs.SegmentedAccentCool);
export const SegmentedAccentWarm = createStory(storyDefs.SegmentedAccentWarm);
export const PopoverTrigger = createStory(storyDefs.PopoverTrigger);
PopoverTrigger.tags = ['USX'];
export const SegmentedPopoverTrigger = createStory(storyDefs.SegmentedPopoverTrigger);
SegmentedPopoverTrigger.tags = ['USX'];
