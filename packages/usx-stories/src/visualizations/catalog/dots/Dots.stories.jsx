import { chartStory } from '../chartStory';
import { dotExamples } from './examples.js';

export default { id: 'visualizations-catalog-dots-and-lollipops', title: 'Charts/Dots and Lollipops', tags: ['autodocs'] };

export const DotPlot = chartStory(
  dotExamples.dotPlot,
  'Compare values for three locations with long labels.'
);
export const Lollipop = chartStory(
  dotExamples.lollipop,
  'Add a stem from zero to each dot so the value has a visible baseline.'
);
export const GroupedDots = chartStory(
  dotExamples.groupedDot,
  'Show two independent observations for each service center.'
);
export const Dumbbell = chartStory(
  dotExamples.dumbbell,
  'Connect the before and after measurements to show the size of each change.'
);
export const ConnectedDots = chartStory(
  dotExamples.connectedDot,
  'Connect three successive readings to follow each center from baseline to follow-up.'
);
export const ExtendedHoursRollout = chartStory(
  dotExamples.rolloutFollowUp,
  'Compare three stages of a rollout across eight centers. One location has only two reported observations, and two locations initially moved in the opposite direction.'
);
