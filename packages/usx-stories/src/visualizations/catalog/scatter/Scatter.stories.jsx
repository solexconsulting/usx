import { chartStory } from '../chartStory';
import { scatterExamples } from './examples.js';

export default { id: 'visualizations-catalog-scatter-and-bubble', title: 'Charts/Scatter and Bubble', tags: ['autodocs'] };

export const ScatterPlot = chartStory(
  scatterExamples.scatter,
  'Plot two numeric measurements per office.'
);
export const CategorizedScatter = chartStory(
  scatterExamples.categorizedScatter,
  'Compare the relationship within urban and regional offices using distinct symbols.'
);
export const LinearTrend = chartStory(
  scatterExamples.trendLine,
  'Add a fitted line that describes the overall relationship across observations.'
);
export const BubbleChart = chartStory(
  scatterExamples.bubble,
  'Use bubble area for a third numeric measure and report that measure in the table and explorer.'
);
export const OfficeWorkloadAndWaits = chartStory(
  scatterExamples.multiCountyBubble,
  'Compare 24 offices across three groups with a third measure encoded as bubble area. A single fitted line summarizes all groups together.'
);
