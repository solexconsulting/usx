import { formatValue } from './data.js';
import { buildModel, type Model } from './model.js';
import type { ChartOptions, ChartSeries } from './options.js';

export interface ChartSelection {
  readonly rowKey: string;
  readonly seriesId: string;
}

export interface ChartReading {
  readonly label: string;
  readonly value: string;
}

export interface ChartRow {
  readonly key: string;
  readonly label: string;
  readonly values: readonly (number | null)[];
  readonly cells: readonly string[];
}

export interface ChartSnapshot {
  readonly type: ChartOptions['type'];
  readonly title: string;
  readonly headingLevel: NonNullable<ChartOptions['headingLevel']>;
  readonly summary: string;
  readonly notes: readonly string[];
  readonly rowLabel: string;
  readonly valueLabel: string;
  readonly series: readonly Readonly<ChartSeries>[];
  readonly headers: readonly string[];
  readonly rows: readonly ChartRow[];
  readonly hasData: boolean;
  readonly selection: ChartSelection | null;
  readonly reading: ChartReading | null;
}

export interface ChartController {
  getSnapshot(): ChartSnapshot;
  update(options: ChartOptions): void;
  select(selection: ChartSelection): void;
  subscribe(listener: (snapshot: ChartSnapshot) => void): () => void;
}

interface Point {
  row: number;
  series: number;
}

export interface ChartState {
  model: Model;
  point: Point | null;
  snapshot: ChartSnapshot;
}

export type ChartChange = 'model' | 'snapshot';

const states = new WeakMap<ChartController, ChartState>();

function position(model: Model, selection?: ChartSelection | null): Point | null {
  if (!model.rows.length) return null;
  return {
    row: Math.max(
      0,
      model.rows.findIndex(({ key }) => key === selection?.rowKey)
    ),
    series: Math.max(
      0,
      model.series.findIndex(({ id }) => id === selection?.seriesId)
    ),
  };
}

function snapshotData(model: Model): Omit<ChartSnapshot, 'selection' | 'reading'> {
  return {
    type: model.type,
    title: model.title,
    headingLevel: model.headingLevel,
    summary: model.summary,
    rowLabel: model.rowLabel,
    valueLabel: model.valueLabel,
    notes: Object.freeze([...(model.notes ?? [])]),
    series: Object.freeze(model.series.map((series) => Object.freeze({ ...series }))),
    headers: Object.freeze([...model.headers]),
    rows: Object.freeze(
      model.rows.map(({ key, label, cells, values }) =>
        Object.freeze({
          key,
          label,
          values: Object.freeze([...values]),
          cells: Object.freeze(
            cells ? [...cells] : values.map((value) => formatValue(model, value))
          ),
        })
      )
    ),
    hasData: model.extent !== null,
  };
}

export function chartReading(model: Model, point: Point): ChartReading {
  const row = model.rows[point.row];
  const series = model.series[point.series];
  const reading = row.readings?.[point.series];
  const includesUnits = reading && (model.type === 'scatter' || model.type === 'map');
  const label =
    [row.label, model.series.length > 1 ? series.label : ''].filter(Boolean).join('. ') + '. ';
  return {
    label: label + (includesUnits ? '' : model.valueLabel + ' '),
    value: reading ?? formatValue(model, row.values[point.series]),
  };
}

function snapshotSelection(
  model: Model,
  point: Point | null
): Pick<ChartSnapshot, 'selection' | 'reading'> {
  if (!point) return { selection: null, reading: null };
  return {
    selection: Object.freeze({
      rowKey: model.rows[point.row].key,
      seriesId: model.series[point.series].id,
    }),
    reading: Object.freeze(chartReading(model, point)),
  };
}

/** Validate options and share the chart data and selection across independently mounted parts. */
export function createChart(options: ChartOptions): ChartController {
  const changes = new EventTarget();
  const model = buildModel(options);
  const point = position(model);
  const state: ChartState = {
    model,
    point,
    snapshot: Object.freeze({ ...snapshotData(model), ...snapshotSelection(model, point) }),
  };
  const controller: ChartController = {
    getSnapshot: () => state.snapshot,
    update(options) {
      const model = buildModel(options);
      const point = position(model, state.snapshot.selection);
      const snapshot = Object.freeze({
        ...snapshotData(model),
        ...snapshotSelection(model, point),
      });
      Object.assign(state, { model, point, snapshot });
      changes.dispatchEvent(new Event('change'));
    },
    select({ rowKey, seriesId }) {
      const { model, point } = state;
      const row = model.rows.findIndex(({ key }) => key === rowKey);
      const series = model.series.findIndex(({ id }) => id === seriesId);
      if (row < 0 || series < 0) throw new RangeError('Select an existing chart row and series.');
      if (point?.row === row && point.series === series) return;
      state.point = { row, series };
      state.snapshot = Object.freeze({
        ...state.snapshot,
        ...snapshotSelection(model, state.point),
      });
      changes.dispatchEvent(new Event('change'));
    },
    subscribe(listener) {
      const onChange = () => listener(state.snapshot);
      changes.addEventListener('change', onChange);
      return () => changes.removeEventListener('change', onChange);
    },
  };
  states.set(controller, state);
  return controller;
}

export function isChartController(
  source: ChartController | ChartOptions
): source is ChartController {
  return states.has(source as ChartController);
}

export function chartState(chart: ChartController): ChartState {
  const state = states.get(chart);
  if (!state) throw new TypeError('Chart parts require a controller created by createChart().');
  return state;
}

export function observeChart(
  chart: ChartController,
  update: (state: ChartState) => void,
  changes: ChartChange = 'model'
): () => void {
  const state = chartState(chart);
  let previous: Model | ChartSnapshot | undefined;
  const sync = () => {
    const next = changes === 'model' ? state.model : state.snapshot;
    if (previous === next) return;
    previous = next;
    update(state);
  };
  sync();
  return chart.subscribe(sync);
}
