import Hint from '../Hint.tsx';
import config from '../config.json';
import { buildArgTypes } from '../../../../usx-stories/src/utils/storyHelpers.jsx';

const generatedArgTypes = buildArgTypes(config.props || {});

export default {
  id: 'react-uswds-hint', title: 'Components/Forms/Hint',
  component: Hint,
  tags: ['USWDS', 'autodocs'],
  argTypes: generatedArgTypes,
  excludeStories: ['storyDefs'],
};

export const storyDefs = {
  Default: config.default,
  WithCustomClass: {
    id: 'hint-2',
    children: 'Enter your full legal name.',
    className: 'text-bold text-italic',
  },
};

export const Default = { args: storyDefs.Default };
export const WithCustomClass = { args: storyDefs.WithCustomClass };
