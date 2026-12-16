const queueSamples = [
  {
    id: 'morning',
    label: 'Morning',
    samples: [4, 5, 6, 6, 8, 8, 8, 9, 10, 12, 13, 15, 17, 19, 19, 23],
  },
  {
    id: 'afternoon',
    label: 'Afternoon',
    samples: [5, 8, 9, 11, 12, 13, 13, 14, 15, 17, 18, 19, 22, 23, 24, 29],
  },
];

const distribution = {
  type: 'histogram',
  title: 'Distribution of wait times',
  summary: 'Afternoon observations included more waits over 20 minutes.',
  xLabel: 'Wait in minutes',
  valueLabel: 'Observations',
  series: queueSamples,
  bins: 7,
};

export const distributionExamples = {
  histogram: { ...distribution, series: queueSamples.slice(1) },
  frequency: { ...distribution, variant: 'frequency' },
  density: { ...distribution, variant: 'density', valueLabel: 'Density per minute' },
  groupedHistogram: distribution,
  threeServiceDistributions: {
    type: 'histogram',
    variant: 'density',
    title: 'Service times by appointment channel',
    summary:
      'Scheduled appointments clustered around 12 minutes. Walk-in service times formed two clusters, near 22 and 45 minutes.',
    xLabel: 'Service time in minutes',
    valueLabel: 'Density per minute',
    bandwidth: 3.5,
    series: [
      {
        id: 'appointments',
        label: 'Scheduled appointments',
        samples: [6, 7, 8, 8, 9, 9, 10, 10, 11, 11, 11, 12, 12, 12, 13, 13, 14, 15, 17, 18, 21, 24],
      },
      {
        id: 'walkIn',
        label: 'Walk-ins',
        samples: [
          15, 17, 18, 19, 20, 21, 21, 22, 23, 24, 24, 25, 26, 30, 39, 40, 41, 43, 44, 45, 45, 46,
          47, 49, 53, 61,
        ],
      },
      {
        id: 'remote',
        label: 'Video appointments',
        dashed: true,
        samples: [9, 13, 16, 18, 20, 22, 24, 25, 26, 26, 27, 28, 29, 30, 31, 32, 34, 38, 45],
      },
    ],
  },
};
