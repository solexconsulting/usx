import { chartStory } from '../chartStory';
import { distributionExamples } from './examples.js';

export default { id: 'visualizations-catalog-distributions', title: 'Charts/Distributions', tags: ['autodocs'] };

export const Histogram = chartStory(
  distributionExamples.histogram,
  'Count afternoon wait times within shared numeric intervals.'
);
export const GroupedHistograms = chartStory(
  distributionExamples.groupedHistogram,
  'Compare morning and afternoon counts using the same interval boundaries.'
);
export const FrequencyPolygons = chartStory(
  distributionExamples.frequency,
  'Connect the observation counts at the midpoint of each bin.'
);
export const DensityCurves = chartStory(
  distributionExamples.density,
  'Compare the shape of two wait-time distributions using a smoothed density estimate.'
);
export const ThreeAppointmentChannels = chartStory(
  distributionExamples.threeServiceDistributions,
  'Use a common bandwidth to compare three channels with different sample sizes, including a bimodal walk-in distribution.'
);
