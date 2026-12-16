function selectControl(options) {
  return { control: 'select', options };
}

const orientation = selectControl(['horizontal', 'vertical']);
const dateFormat = selectControl(['date', 'month']);
const series = { control: 'object' };
const numberControl = { control: 'number' };

const familyControls = {
  bar: {
    defaults: { orientation: 'horizontal' },
    argTypes: { orientation },
  },
  'grouped-bar': {
    defaults: { orientation: 'vertical', mode: 'grouped' },
    argTypes: {
      orientation,
      mode: selectControl(['grouped', 'stacked', 'percent', 'diverging']),
      series,
    },
  },
  line: {
    defaults: { dateFormat: 'date', markers: true, referenceLines: [] },
    argTypes: { dateFormat, series },
  },
  area: {
    defaults: { dateFormat: 'date', markers: false, mode: 'overlap' },
    argTypes: { dateFormat, mode: selectControl(['overlap', 'stacked', 'percent']), series },
  },
  dot: {
    defaults: { variant: 'dot' },
    argTypes: { variant: selectControl(['dot', 'lollipop', 'connected', 'dumbbell']), series },
  },
  'part-to-whole': {
    defaults: { variant: 'donut' },
    argTypes: { variant: selectControl(['pie', 'donut', 'stacked', 'percent', 'waffle']) },
  },
  histogram: {
    defaults: { variant: 'histogram', bins: 10, bandwidth: undefined },
    argTypes: {
      variant: selectControl(['histogram', 'frequency', 'density']),
      series,
      bins: { control: { type: 'number', min: 1, max: 100, step: 1 } },
      bandwidth: { control: 'number', if: { arg: 'variant', eq: 'density' } },
    },
  },
  scatter: {
    defaults: { variant: 'scatter', trendLine: false, sizeLabel: undefined, series: undefined },
    argTypes: {
      variant: selectControl(['scatter', 'bubble']),
      series,
      sizeLabel: { control: 'text', if: { arg: 'variant', eq: 'bubble' } },
    },
  },
  heatmap: {
    defaults: { variant: 'matrix' },
    argTypes: { variant: selectControl(['matrix', 'grid', 'annotated']), series },
  },
  map: {
    defaults: {
      variant: 'choropleth',
      projection: 'equal-earth',
      panZoom: false,
      regions: [],
      points: [],
    },
    argTypes: {
      variant: selectControl(['choropleth', 'proportional', 'point', 'bubble', 'regional']),
      projection: selectControl(['equal-earth', 'mercator', 'albers-usa']),
    },
  },
  metric: {
    defaults: {
      variant: 'kpi',
      target: undefined,
      min: undefined,
      max: undefined,
      status: undefined,
      ranges: [],
      history: [],
    },
    argTypes: {
      variant: selectControl(['kpi', 'progress', 'bullet', 'gauge', 'sparkline']),
      value: numberControl,
      target: numberControl,
      min: numberControl,
      max: numberControl,
      status: { control: 'text' },
    },
  },
};

const commonArgTypes = {
  headingLevel: selectControl([2, 3, 4, 5, 6]),
  locale: { control: 'text', description: 'Locale for number and date formatting, such as en-US.' },
  explorer: { control: 'boolean', description: 'Show the keyboard explorer.' },
  dataDisclosure: { control: 'boolean', description: 'Show the View data disclosure.' },
  tooltip: { control: 'boolean', description: 'Show the hover preview.' },
  selectOnClick: {
    control: 'boolean',
    if: { arg: 'explorer' },
    description: 'Select marks by pointer alongside the keyboard explorer.',
  },
};

export function chartControls({ type, title, summary, valueLabel, ...options }, mountOptions = {}) {
  const {
    explorer = true,
    dataDisclosure = true,
    tooltip = explorer,
    selectOnClick = explorer,
  } = mountOptions;
  const family = familyControls[type];
  const argTypes =
    type === 'heatmap' && options.variant === 'calendar'
      ? { variant: { control: false } }
      : family.argTypes;

  return {
    args: {
      title,
      summary,
      valueLabel,
      headingLevel: 2,
      locale: undefined,
      ...family.defaults,
      ...options,
      explorer,
      dataDisclosure,
      tooltip,
      selectOnClick,
    },
    argTypes: { ...commonArgTypes, ...argTypes },
  };
}
