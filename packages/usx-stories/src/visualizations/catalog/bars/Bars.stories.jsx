import { chartStory } from '../chartStory';
import { barExamples } from './examples.js';

export default { id: 'visualizations-catalog-bars', title: 'Charts/Bars', tags: ['autodocs'] };

export const HorizontalBars = chartStory(
  barExamples.horizontalBar,
  'Compare one value per category with labels beside the marks.'
);
export const VerticalBars = chartStory(
  barExamples.verticalBar,
  'Follow four ordered categories using short axis labels and full labels in the explorer.'
);
export const HorizontalGroupedBars = chartStory(
  barExamples.horizontalGroupedBar,
  'Compare three application channels within each month on a shared scale.'
);
export const StackedBars = chartStory(
  barExamples.stackedBar,
  'Show how each channel contributes to monthly totals.'
);
export const PercentStackedBars = chartStory(
  barExamples.percentStackedBar,
  'Compare the channel mix across months with different totals. The table includes raw counts and shares.'
);
export const DivergingBars = chartStory(
  barExamples.divergingBar,
  'Use zero as the common baseline for increases and decreases.'
);
export const TwelveMonthsByDistrict = chartStory(
  barExamples.groupedVerticalBar,
  'Compare three districts across 12 groups. On narrow screens, choosing a month in the explorer scrolls its group into view.'
);
export const AnnualBudgetVariance = chartStory(
  barExamples.annualVariance,
  'Stack signed variances for five programs. December travel is unreported, while some staffing variances are zero.'
);
