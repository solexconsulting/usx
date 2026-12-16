import { monthStarts } from '../monthStarts.js';
import { time, timeSingle } from '../permitData.js';

export const lineExamples = {
  singleLine: { ...timeSingle, type: 'line', markers: false },
  markedLine: { ...time, type: 'line', markers: true },
  lineWithGap: {
    type: 'line',
    title: 'Average wait time by service center',
    summary:
      'North reduced its average wait from 24 to 12 minutes between January and April. South reported no March figure.',
    dateLabel: 'Month',
    valueLabel: 'Average wait in minutes',
    series: [
      { id: 'north', label: 'North' },
      { id: 'south', label: 'South' },
    ],
    data: [
      { date: '2026-01-01', values: { north: 24, south: 19 } },
      { date: '2026-02-01', values: { north: 22, south: 16 } },
      { date: '2026-03-01', values: { north: 17, south: null } },
      { date: '2026-04-01', values: { north: 12, south: 17 } },
    ],
  },
  referenceLine: {
    ...timeSingle,
    type: 'line',
    referenceLines: [{ label: 'Monthly target', value: 100 }],
  },
  confidenceBand: {
    ...timeSingle,
    type: 'line',
    title: 'Online submissions with confidence bounds',
    summary: 'The estimate rose over the period.',
    data: timeSingle.data.map((row) => ({
      ...row,
      bands: { online: [row.values.online - 12, row.values.online + 12] },
    })),
  },
  dualPeriod: {
    ...timeSingle,
    type: 'line',
    title: 'Online applications in 2025 and 2026',
    summary: 'Online volumes were higher in 2026 in every month shown.',
    series: [
      { id: 'online', label: '2026' },
      { id: 'prior', label: '2025', dashed: true },
    ],
    data: timeSingle.data.map(({ date, values }, index) => ({
      date,
      values: { ...values, prior: 65 + 9 * index },
    })),
  },
  annualForecast: {
    type: 'line',
    title: 'Annual permit demand against planned capacity',
    summary:
      'Forecast demand exceeded planned capacity from May through August. July had the highest forecast and no observed count.',
    dateLabel: 'Month',
    dateFormat: 'month',
    valueLabel: 'Permits per month',
    markers: true,
    series: [
      { id: 'observed', label: 'Observed' },
      { id: 'forecast', label: 'Forecast', dashed: true },
      { id: 'previous', label: 'Prior year', dashed: true },
    ],
    referenceLines: [
      { label: 'Planned capacity', value: 155 },
      { label: 'Surge capacity', value: 210 },
    ],
    data: monthStarts(2026, 12).map((date, index) => {
      const forecast = [110, 122, 138, 150, 165, 178, 196, 182, 154, 149, 134, 120][index];
      return {
        date,
        values: {
          observed: [103, 117, 126, 148, 160, 181, null, 175, 152, 143, 128, 114][index],
          forecast,
          previous: [93, 99, 112, 123, 133, 148, 154, 150, 138, 120, 111, 98][index],
        },
        bands: { forecast: [forecast - 12, forecast + (index > 3 && index < 8 ? 20 : 12)] },
      };
    }),
  },
};
