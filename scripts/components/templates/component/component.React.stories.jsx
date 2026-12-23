import React from 'react';
import {{Name}} from '../{{Name}}.tsx';
import config from '../config.json';
import { buildArgTypes } from '../../../../usx-stories/src/utils/storyHelpers.jsx';

export const storyDefs = {
  Default: config.default || {},
};

export default {
  id: 'react-usx-{{kebab}}',
  title: 'Components/{{group}}/{{Name}}',
  component: {{Name}},
  tags: ['USX', 'autodocs'],
  argTypes: buildArgTypes(config.props || {}),
  excludeStories: ['storyDefs'],
};

export const Default = { args: storyDefs.Default };
