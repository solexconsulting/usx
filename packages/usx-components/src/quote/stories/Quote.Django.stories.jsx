import React from 'react';
import config from '../config.json';
import { buildArgTypes, createDjangoStory } from '../../../../usx-stories/src/utils/storyHelpers.jsx';
import { storyDefs } from './Quote.React.stories.jsx';

export default {
  id: 'django-usx-quote', title: 'Components/Data & Content/Quote',
  tags: ['USX', 'autodocs'],
  argTypes: buildArgTypes(config.props || {}),
  decorators: [(Story) => <div className="padding-3"><Story /></div>],
};

const createStory = createDjangoStory({ componentName: 'quote' });

export const Default = createStory(storyDefs.Default);
export const WithAttribution = createStory(storyDefs.WithAttribution);
export const WithAvatar = createStory(storyDefs.WithAvatar);
export const Vertical = createStory(storyDefs.Vertical);
export const WithCalloutProps = createStory(storyDefs.WithCalloutProps);
export const WithSource = createStory(storyDefs.WithSource);
export const WithAvatarAndSource = createStory(storyDefs.WithAvatarAndSource);
export const SourceTitleOnly = createStory(storyDefs.SourceTitleOnly);
export const SourceLinkOnly = createStory(storyDefs.SourceLinkOnly);
export const RichContent = createStory(storyDefs.RichContent);
export const CustomAttribution = createStory(storyDefs.CustomAttribution);
