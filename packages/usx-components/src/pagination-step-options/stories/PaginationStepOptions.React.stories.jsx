import config from '../config.json';
import PaginationStepOptions from '../PaginationStepOptions.tsx';
import { buildArgTypes } from '../../../../usx-stories/src/utils/storyHelpers.jsx';

export const storyDefs = {
  Default: config.default,
  Custom: {
    id: 'pagination-step-options-custom',
    label: 'Rows per page',
    pageSize: 25,
    pageSizeOptions: [10, 25, 50],
  },
};

export default {
  id: 'react-uswds-pagination-step-options', title: 'Components/Navigation/Pagination/Step Options',
  component: PaginationStepOptions,
  tags: ['USWDS', 'autodocs'],
  excludeStories: ['storyDefs'],
  argTypes: buildArgTypes(config.props),
};

export const Default = { args: storyDefs.Default };
export const Custom = { args: storyDefs.Custom };
