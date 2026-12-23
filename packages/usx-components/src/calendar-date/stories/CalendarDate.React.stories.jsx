
import CalendarDate from '../CalendarDate.tsx';
import config from '../config.json';
import { buildArgTypes } from '../../../../usx-stories/src/utils/storyHelpers.jsx';

export const storyDefs = {
  Default: config.default,
};

export default {
  id: 'react-uswds-calendardate', title: 'Components/Data & Content/CalendarDate',
  component: CalendarDate,
  tags: ['USWDS', 'autodocs'],
  argTypes: buildArgTypes(config.props || {}),
  excludeStories: ['storyDefs'],
};

export const Default = { args: storyDefs.Default };
