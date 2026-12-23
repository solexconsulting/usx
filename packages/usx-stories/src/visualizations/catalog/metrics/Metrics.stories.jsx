import React from 'react';
import Card from '../../../../../usx-components/src/card/Card';
import { chartStory } from '../chartStory';
import { metricExamples, metricLayouts } from './examples.js';

export default {
  id: 'visualizations-catalog-metrics', title: 'Charts/Metrics',
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      <div className="maxw-tablet">
        <Story />
      </div>
    ),
  ],
};

export const KPI = {
  ...chartStory(
    metricExamples.kpi,
    'Mount the KPI inside a USX Card when a dashboard needs a dedicated space for the headline reading.',
    { mountOptions: metricLayouts.kpi }
  ),
  decorators: [
    (Story) => (
      <Card
        className="margin-0"
        style={{
          '--usx-viz-ink': 'var(--usx-card-text, var(--usx-text-ink))',
          '--usx-viz-surface': 'var(--usx-card-bg, var(--usx-surface-1))',
        }}
      >
        <div className="padding-3">
          <Story />
        </div>
      </Card>
    ),
  ],
};
export const Progress = chartStory(
  metricExamples.progress,
  'Place progress next to the surrounding page content. The text gives the exact count and how much work remains.',
  { mountOptions: metricLayouts.progress }
);
export const Gauge = chartStory(
  metricExamples.gauge,
  'Use a bounded dial when the target and the upper limit represent different things.',
  { mountOptions: metricLayouts.gauge }
);
export const BulletChart = chartStory(
  metricExamples.bullet,
  'Compare the current reading with a target and three performance bands. The band labels and bounds are available in text.',
  { mountOptions: metricLayouts.bullet }
);
export const Sparkline = chartStory(
  metricExamples.sparkline,
  'Pair a headline number with six months of context. View data gives the exact monthly readings.',
  { mountOptions: metricLayouts.sparkline }
);
export const TwoYearTargetHistory = chartStory(
  metricExamples.rollingTarget,
  'The dashed line marks the service target. Gaps show months with no report, and View data gives the exact monthly readings.',
  { mountOptions: metricLayouts.rollingTarget }
);
