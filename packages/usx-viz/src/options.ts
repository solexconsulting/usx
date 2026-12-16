interface ChartContent {
  title: string;
  headingLevel?: 2 | 3 | 4 | 5 | 6;
  summary: string;
  valueLabel: string;
  locale?: string;
}

export interface ChartSeries {
  id: string;
  label: string;
  dashed?: boolean;
}

type Values = Readonly<Record<string, number | null>>;
type Category = { category: string; tickLabel?: string };
type CategoryValue = Category & { value: number | null };
type CategorySeries = Category & { values: Values };
type DateValue = { date: string; value: number | null };

interface SeriesChart extends ChartContent {
  series: readonly ChartSeries[];
}

interface CategoryChart extends SeriesChart {
  categoryLabel: string;
  data: readonly CategorySeries[];
}

export interface BarChartOptions extends ChartContent {
  type: 'bar';
  orientation?: 'horizontal' | 'vertical';
  categoryLabel: string;
  data: readonly CategoryValue[];
}

export interface GroupedBarChartOptions extends CategoryChart {
  type: 'grouped-bar';
  orientation?: 'horizontal' | 'vertical';
  mode?: 'grouped' | 'stacked' | 'percent' | 'diverging';
}

interface TimeChart extends SeriesChart {
  dateLabel: string;
  dateFormat?: 'date' | 'month';
  markers?: boolean;
  data: readonly {
    date: string;
    values: Values;
    bands?: Readonly<Record<string, readonly [number, number] | null>>;
  }[];
}

export interface LineChartOptions extends TimeChart {
  type: 'line';
  referenceLines?: readonly { label: string; value: number }[];
}

export interface AreaChartOptions extends TimeChart {
  type: 'area';
  mode?: 'overlap' | 'stacked' | 'percent';
}

export interface DotChartOptions extends CategoryChart {
  type: 'dot';
  variant?: 'dot' | 'lollipop' | 'connected' | 'dumbbell';
}

export interface PartToWholeChartOptions extends ChartContent {
  type: 'part-to-whole';
  variant?: 'pie' | 'donut' | 'stacked' | 'percent' | 'waffle';
  categoryLabel: string;
  data: readonly CategoryValue[];
}

export interface DistributionChartOptions extends ChartContent {
  type: 'histogram';
  variant?: 'histogram' | 'frequency' | 'density';
  xLabel: string;
  bins?: number;
  bandwidth?: number;
  series: readonly (ChartSeries & { samples: readonly number[] })[];
}

export interface ScatterChartOptions extends ChartContent {
  type: 'scatter';
  variant?: 'scatter' | 'bubble';
  xLabel: string;
  sizeLabel?: string;
  trendLine?: boolean;
  series?: readonly ChartSeries[];
  data: readonly {
    id: string;
    label: string;
    x: number;
    y: number;
    size?: number;
    series?: string;
  }[];
}

export type HeatmapChartOptions =
  | (CategoryChart & { type: 'heatmap'; variant?: 'matrix' | 'grid' | 'annotated' })
  | (ChartContent & { type: 'heatmap'; variant: 'calendar'; data: readonly DateValue[] });

export type RegionGeometry =
  | { type: 'Polygon'; coordinates: number[][][] }
  | { type: 'MultiPolygon'; coordinates: number[][][][] };

export interface MapChartOptions extends ChartContent {
  type: 'map';
  variant?: 'choropleth' | 'proportional' | 'point' | 'bubble' | 'regional';
  projection?: 'equal-earth' | 'mercator' | 'albers-usa';
  /** Enable map navigation with drag, pinch, and buttons. Defaults to false. */
  panZoom?: boolean;
  regions?: readonly {
    id: string;
    label: string;
    geometry: RegionGeometry;
    value?: number | null;
    center?: readonly [number, number];
  }[];
  points?: readonly {
    id: string;
    label: string;
    coordinates: readonly [number, number];
    value?: number | null;
  }[];
}

export interface MetricChartOptions extends ChartContent {
  type: 'metric';
  variant?: 'kpi' | 'progress' | 'bullet' | 'gauge' | 'sparkline';
  value: number | null;
  target?: number;
  min?: number;
  max?: number;
  status?: string;
  ranges?: readonly { label: string; to: number }[];
  history?: readonly DateValue[];
}

export type ChartOptions =
  | BarChartOptions
  | GroupedBarChartOptions
  | LineChartOptions
  | AreaChartOptions
  | DotChartOptions
  | PartToWholeChartOptions
  | DistributionChartOptions
  | ScatterChartOptions
  | HeatmapChartOptions
  | MapChartOptions
  | MetricChartOptions;
