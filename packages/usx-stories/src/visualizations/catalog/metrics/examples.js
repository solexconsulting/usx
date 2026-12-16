import { monthStarts } from '../monthStarts.js';

const embeddedMetric = { explorer: false, dataDisclosure: false };
const metricWithHistory = { ...embeddedMetric, dataDisclosure: true };

function monthlyHistory(year, values) {
  return monthStarts(year, values.length).map((date, index) => ({ date, value: values[index] }));
}

export const metricLayouts = {
  kpi: embeddedMetric,
  progress: embeddedMetric,
  bullet: embeddedMetric,
  gauge: embeddedMetric,
  sparkline: metricWithHistory,
  rollingTarget: metricWithHistory,
};

export const metricExamples = {
  kpi: {
    type: 'metric',
    title: 'Applications processed this quarter',
    summary: 'The team processed 840 applications by the end of May, toward a goal of 1,000.',
    valueLabel: 'Applications',
    value: 840,
    target: 1000,
  },
  progress: {
    type: 'metric',
    variant: 'progress',
    title: 'Quarterly facility inspections',
    summary: 'The team completed 54 of 60 planned inspections. Six remain this quarter.',
    valueLabel: 'Inspections',
    value: 54,
    target: 60,
  },
  bullet: {
    type: 'metric',
    variant: 'bullet',
    title: 'Monthly cases resolved',
    summary: 'Staff resolved 184 cases in May, 16 short of the 200-case target.',
    valueLabel: 'Cases',
    value: 184,
    target: 200,
    max: 250,
    ranges: [
      { label: 'Below expectation', to: 150 },
      { label: 'Approaching target', to: 200 },
      { label: 'At or above target', to: 250 },
    ],
  },
  gauge: {
    type: 'metric',
    variant: 'gauge',
    title: 'Workshop seats booked',
    summary: 'Participants have booked 72 of 120 seats. The registration target is 90 seats.',
    valueLabel: 'Seats',
    value: 72,
    target: 90,
    max: 120,
  },
  sparkline: {
    type: 'metric',
    variant: 'sparkline',
    title: 'Monthly library visits',
    summary: 'Visits rose from 485 in January to 702 in June, with declines in March and May.',
    valueLabel: 'Visits',
    value: 702,
    history: monthlyHistory(2026, [485, 555, 521, 640, 626, 702]),
  },
  rollingTarget: {
    type: 'metric',
    variant: 'sparkline',
    title: 'Monthly inspections against the service target',
    summary:
      'Inspections rose from 799 in January 2025 to 1,084 in December 2026. Three months reached the 1,100 goal. April and May 2025 went unreported.',
    valueLabel: 'Inspections',
    value: 1084,
    target: 1100,
    min: 0,
    max: 1200,
    history: monthlyHistory(2025, [
      799,
      815,
      871,
      null,
      null,
      923,
      935,
      910,
      979,
      1004,
      967,
      955,
      961,
      986,
      1020,
      1052,
      1061,
      1105,
      1121,
      1098,
      1013,
      1113,
      1090,
      1084,
    ]),
  },
};
