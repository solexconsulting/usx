import Required from '../Required.tsx';
import config from '../config.json';
import { buildArgTypes } from '../../../../usx-stories/src/utils/storyHelpers.jsx';

const generatedArgTypes = buildArgTypes(config.props || {});

export default {
  id: 'react-usx-required', title: 'Components/Forms/Required',
  component: Required,
  tags: ['USX', 'autodocs'],
  argTypes: generatedArgTypes,
  excludeStories: ['storyDefs'],
};

export const storyDefs = {
  Default: config.default,
  WithCustomTitle: {
    children: 'Hover over the asterisk',
    title: 'Custom Title Example'
  },
};

export const Default = { args: storyDefs.Default };
export const WithCustomTitle = { args: storyDefs.WithCustomTitle };