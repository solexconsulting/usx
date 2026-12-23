import { componentInit } from '../../../../usx-stories/src/utils/storyHelpers.jsx';

import config from '../config.json';
import { buildArgTypes, createDjangoStory } from '../../../../usx-stories/src/utils/storyHelpers.jsx';
import { storyDefs } from './Code.React.stories.jsx';

export default {
  decorators: [...componentInit('copyToClipboard')],
  id: 'django-usx-code', title: 'Components/Data & Content/Code',
  tags: ['USX', 'autodocs'],
  argTypes: buildArgTypes(config.props || {}),
};

const createStory = createDjangoStory({ componentName: 'code' });

export const Default = createStory(storyDefs.Default);
export const WithLineNumbers = createStory(storyDefs.WithLineNumbers);
export const HighlightedLine = createStory(storyDefs.HighlightedLine);
export const LongLine = createStory(storyDefs.LongLine);
export const WithHTMLFragment = createStory(storyDefs.WithHTMLFragment);
export const WithHTMLMarkup = createStory(storyDefs.WithHTMLMarkup);
export const WithReactMarkup = createStory(storyDefs.WithReactMarkup);
export const ReactMarkupWithHTMLFragment = createStory(storyDefs.ReactMarkupWithHTMLFragment);
export const WithoutPrefix = createStory(storyDefs.WithoutPrefix);
export const WithColor = createStory(storyDefs.WithColor);
export const WithCopyButton = createStory(storyDefs.WithCopyButton);
export const WithManyLinesAndMaxHeight = createStory(storyDefs.WithManyLinesAndMaxHeight);
export const WithLongLine = createStory(storyDefs.WithLongLine);
