import { chartStory } from '../chartStory';
import { areaExamples } from './examples.js';

export default { id: 'visualizations-catalog-areas', title: 'Charts/Areas', tags: ['autodocs'] };

export const SingleArea = chartStory(
  areaExamples.area,
  'Fill the area between one monthly series and zero to show magnitude over time.'
);
export const OverlappingAreas = chartStory(
  areaExamples.multiArea,
  'Compare several independent time series with a shared baseline.'
);
export const StackedAreas = chartStory(
  areaExamples.stackedArea,
  'Show total monthly demand and each channel’s contribution in the same view.'
);
export const PercentStackedAreas = chartStory(
  areaExamples.percentArea,
  'Compare how the share of applications through each channel changed over four months.'
);
export const TwoYearServiceMix = chartStory(
  areaExamples.twoYearServiceMix,
  'Follow five contact channels across 24 months. When a count is missing, the corresponding date has no complete composition.'
);
