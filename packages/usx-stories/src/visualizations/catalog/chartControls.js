const defaults = {
  bar: { orientation: 'horizontal' },
  'grouped-bar': { orientation: 'vertical', mode: 'grouped' },
  line: { dateFormat: 'date', markers: true, referenceLines: [] },
  area: { dateFormat: 'date', markers: false, mode: 'overlap' },
  dot: { variant: 'dot' },
  'part-to-whole': { variant: 'donut' },
  histogram: { variant: 'histogram', bins: 10, bandwidth: undefined },
  scatter: { variant: 'scatter', trendLine: false, sizeLabel: undefined, series: undefined },
  heatmap: { variant: 'matrix' },
  map: {
    variant: 'choropleth',
    projection: 'equal-earth',
    panZoom: false,
    regions: [],
    points: [],
  },
  metric: {
    variant: 'kpi',
    target: undefined,
    min: undefined,
    max: undefined,
    status: undefined,
    ranges: [],
    history: [],
  },
};

const variants = {
  dot: ['dot', 'lollipop', 'connected', 'dumbbell'],
  'part-to-whole': ['pie', 'donut', 'stacked', 'percent', 'waffle'],
  histogram: ['histogram', 'frequency', 'density'],
  scatter: ['scatter', 'bubble'],
  heatmap: ['matrix', 'grid', 'annotated'],
  map: ['choropleth', 'proportional', 'point', 'bubble', 'regional'],
  metric: ['kpi', 'progress', 'bullet', 'gauge', 'sparkline'],
};

function select(options) {
  return { control: 'select', options };
}

export function chartControls({ type, ...options }, mountOptions = {}) {
  const {
    explorer = true,
    dataDisclosure = true,
    tooltip = explorer,
    selectOnClick = explorer,
  } = mountOptions;
  const args = {
    title: options.title,
    summary: options.summary,
    valueLabel: options.valueLabel,
    headingLevel: 2,
    locale: undefined,
    ...defaults[type],
    ...options,
    explorer,
    dataDisclosure,
    tooltip,
    selectOnClick,
  };
  const argTypes = {
    headingLevel: select([2, 3, 4, 5, 6]),
    locale: {
      control: 'text',
      description: 'Locale for number and date formatting, such as en-US.',
    },
    explorer: { control: 'boolean', description: 'Show the keyboard explorer.' },
    dataDisclosure: { control: 'boolean', description: 'Show the View data disclosure.' },
    tooltip: { control: 'boolean', description: 'Show the hover preview.' },
    selectOnClick: {
      control: 'boolean',
      if: { arg: 'explorer' },
      description: 'Select marks by pointer alongside the keyboard explorer.',
    },
  };

  if ('orientation' in args) argTypes.orientation = select(['horizontal', 'vertical']);
  if ('dateFormat' in args) argTypes.dateFormat = select(['date', 'month']);
  if ('series' in args) argTypes.series = { control: 'object' };
  if ('mode' in args) {
    argTypes.mode = select(
      type === 'area'
        ? ['overlap', 'stacked', 'percent']
        : ['grouped', 'stacked', 'percent', 'diverging']
    );
  }
  if ('variant' in args) {
    argTypes.variant = args.variant === 'calendar' ? { control: false } : select(variants[type]);
  }
  if (type === 'map') {
    argTypes.projection = select(['equal-earth', 'mercator', 'albers-usa']);
  }
  if (type === 'histogram') {
    argTypes.bins = { control: { type: 'number', min: 1, max: 100, step: 1 } };
    argTypes.bandwidth = { control: 'number', if: { arg: 'variant', eq: 'density' } };
  }
  if (type === 'scatter')
    argTypes.sizeLabel = { control: 'text', if: { arg: 'variant', eq: 'bubble' } };
  if (type === 'metric') {
    for (const name of ['value', 'target', 'min', 'max']) argTypes[name] = { control: 'number' };
    argTypes.status = { control: 'text' };
  }

  return { args, argTypes };
}
