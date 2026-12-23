import { chartStory } from '../chartStory';
import { heatmapExamples } from './examples.js';

export default { id: 'visualizations-catalog-heatmaps', title: 'Charts/Heatmaps', tags: ['autodocs'] };

export const CategoricalMatrix = chartStory(
  heatmapExamples.matrix,
  'Compare values across two named categories using a shared intensity scale.'
);
export const CompactGrid = chartStory(
  heatmapExamples.grid,
  'Use a compact grid when the relative pattern is the focus.'
);
export const AnnotatedMatrix = chartStory(
  heatmapExamples.annotatedHeatmap,
  'Print exact counts in each cell of a small matrix.'
);
export const EightWeekCalendar = chartStory(
  heatmapExamples.calendar,
  'Arrange daily counts by week and day to show the weekday pattern.'
);
export const FullYearCalendar = chartStory(
  heatmapExamples.annualCalendar,
  'Navigate 365 observations, including a missing week and genuine zero counts. The chart scrolls the selected week into view when space is limited.'
);
