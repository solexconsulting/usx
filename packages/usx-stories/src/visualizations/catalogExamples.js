import { barExamples } from './catalog/bars/examples.js';
import { lineExamples } from './catalog/lines/examples.js';
import { areaExamples } from './catalog/areas/examples.js';
import { dotExamples } from './catalog/dots/examples.js';
import { partToWholeExamples } from './catalog/part-to-whole/examples.js';
import { distributionExamples } from './catalog/distributions/examples.js';
import { scatterExamples } from './catalog/scatter/examples.js';
import { heatmapExamples } from './catalog/heatmaps/examples.js';
import { mapExamples } from './catalog/maps/examples.js';
import { metricExamples } from './catalog/metrics/examples.js';

export const catalogExamples = {
  ...barExamples,
  ...lineExamples,
  ...areaExamples,
  ...dotExamples,
  ...partToWholeExamples,
  ...distributionExamples,
  ...scatterExamples,
  ...heatmapExamples,
  ...mapExamples,
  ...metricExamples,
};
