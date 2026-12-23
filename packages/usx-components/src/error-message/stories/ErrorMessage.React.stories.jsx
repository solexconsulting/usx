import ErrorMessage from '../ErrorMessage.tsx';
import config from '../config.json';
import { buildArgTypes } from '../../../../usx-stories/src/utils/storyHelpers.jsx';

const generatedArgTypes = buildArgTypes(config.props || {});

export default {
  id: 'react-uswds-errormessage', title: 'Components/Forms/ErrorMessage',
  component: ErrorMessage,
  tags: ['USWDS', 'autodocs'],
  argTypes: generatedArgTypes,
  excludeStories: ['storyDefs'],
};

export const storyDefs = {
  Default: config.default,
  WithCustomClass: {
    id: 'error-2',
    children: 'Enter a valid email address.',
    className: 'text-normal text-italic',
  },
};

export const Default = { args: storyDefs.Default };
export const WithCustomClass = { args: storyDefs.WithCustomClass };
