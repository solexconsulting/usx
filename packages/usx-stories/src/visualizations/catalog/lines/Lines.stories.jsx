import { chartStory } from '../chartStory';
import { lineExamples } from './examples.js';

export default { id: 'visualizations-catalog-lines', title: 'Charts/Lines', tags: ['autodocs'] };

export const SingleTrend = chartStory(
  lineExamples.singleLine,
  'Plot one series of monthly counts without point markers.'
);
export const MultipleSeriesWithMarkers = chartStory(
  lineExamples.markedLine,
  'Use distinct point markers to follow three series across the same dates.'
);
export const MissingObservation = chartStory(
  lineExamples.lineWithGap,
  'Supply a null reading for a known reporting date to leave a gap in that series.'
);
export const TargetReference = chartStory(
  lineExamples.referenceLine,
  'Compare a trend against a fixed monthly target. The figure notes give the target value in text.'
);
export const ConfidenceBand = chartStory(
  lineExamples.confidenceBand,
  'Give each estimate lower and upper bounds. The explorer and table report both endpoints.'
);
export const YearOverYear = chartStory(
  lineExamples.dualPeriod,
  'Align two years on the same month axis and distinguish the prior period with a dashed line.'
);
export const AnnualForecastWithCapacity = chartStory(
  lineExamples.annualForecast,
  'Combine monthly actuals, a dashed forecast with variable intervals, a prior-year baseline, and two capacity references. July actuals remain unreported.'
);
