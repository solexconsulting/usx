import { chartStory } from '../chartStory';
import { partToWholeExamples } from './examples.js';

export default { id: 'visualizations-catalog-part-to-whole', title: 'Charts/Part to Whole', tags: ['autodocs'] };

export const Pie = chartStory(
  partToWholeExamples.pie,
  'Show three mutually exclusive parts of a total.'
);
export const Donut = chartStory(
  partToWholeExamples.donut,
  'Show the same parts in a ring with a center total.'
);
export const StackedBar = chartStory(
  partToWholeExamples.partStackedBar,
  'Show the size of each part along one shared horizontal scale.'
);
export const PercentStackedBar = chartStory(
  partToWholeExamples.partPercentBar,
  'Use a full-width 100 percent scale to emphasize proportions.'
);
export const Waffle = chartStory(
  partToWholeExamples.waffle,
  'Estimate the composition of a total in a 100-cell grid.'
);
export const SurveySharesWithSmallCategories = chartStory(
  partToWholeExamples.detailedWaffle,
  'Compare six channels including one zero and one share below one cell. The explorer and table report the original counts and shares.'
);
