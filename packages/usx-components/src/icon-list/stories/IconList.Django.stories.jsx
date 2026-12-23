// import React from 'react';
import config from '../config.json';
import { buildArgTypes, createDjangoStory } from '../../../../usx-stories/src/utils/storyHelpers.jsx';
import { storyDefs } from './IconList.React.stories.jsx';

const generatedArgTypes = buildArgTypes(config.props || {});

export default {
  id: 'django-uswds-iconlist', title: 'Components/Data & Content/IconList',
  tags: ['USWDS', 'autodocs'],
  argTypes: generatedArgTypes,
};

const createStory = createDjangoStory({ componentName: 'icon-list' });

export const Default = createStory(storyDefs.Default);
export const SimpleContent = createStory(storyDefs.SimpleContent);
export const Captioned = createStory(storyDefs.Captioned);
Captioned.tags = ['USX'];
export const RichContent = createStory(storyDefs.RichContent);
export const CustomSizeWithRichContent = createStory(storyDefs.CustomSizeWithRichContent);
export const CustomSize = createStory(storyDefs.CustomSize);
