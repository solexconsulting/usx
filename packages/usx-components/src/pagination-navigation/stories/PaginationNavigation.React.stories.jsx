import config from '../config.json';
import PaginationNavigation from '../PaginationNavigation.tsx';
import { buildArgTypes } from '../../../../usx-stories/src/utils/storyHelpers.jsx';

export const storyDefs = {
  Default: config.default,
  Bounded: { currentPage: 10, totalPages: 24 },
  Unbounded: { currentPage: 10 },
  IconOnly: { currentPage: 5, totalPages: 20, hideLinkText: true },
  UnboundedIconOnly: { currentPage: 5, hideLinkText: true },
};

export default {
  id: 'react-uswds-pagination-navigation', title: 'Components/Navigation/Pagination/Navigation',
  component: PaginationNavigation,
  tags: ['USWDS', 'autodocs'],
  excludeStories: ['storyDefs'],
  argTypes: buildArgTypes(config.props),
};

export const Default = { args: storyDefs.Default };
export const Bounded = { args: storyDefs.Bounded };
export const Unbounded = { args: storyDefs.Unbounded };
export const IconOnly = { args: storyDefs.IconOnly };
export const UnboundedIconOnly = { args: storyDefs.UnboundedIconOnly };
