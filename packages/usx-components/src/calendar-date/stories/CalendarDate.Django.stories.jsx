
import config from '../config.json';
import { buildArgTypes, createDjangoStory } from '../../../../usx-stories/src/utils/storyHelpers.jsx';
import { storyDefs } from './CalendarDate.React.stories.jsx';

export default {
  id: 'django-uswds-calendardate', title: 'Components/Data & Content/CalendarDate',
  tags: ['USWDS', 'autodocs'],
  argTypes: buildArgTypes(config.props || {}),
};

const createStory = createDjangoStory({ componentName: 'calendar-date' });

export const Default = createStory(storyDefs.Default);
