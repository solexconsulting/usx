import {
  barModel,
  categoryModel,
  type BarModel,
  type DotModel,
  type GroupedBarModel,
} from './charts/category/model.js';
import { distributionModel, type DistributionModel } from './charts/distribution/model.js';
import { heatmapModel, type HeatmapModel } from './charts/heatmap/model.js';
import { mapModel, type MapModel } from './charts/map/model.js';
import { metricModel, type MetricModel } from './charts/metric/model.js';
import { partModel, type PartModel } from './charts/part-to-whole/model.js';
import { scatterModel, type ScatterModel } from './charts/scatter/model.js';
import { timeModel, type TimeSeriesModel } from './charts/time-series/model.js';
import { chartContent } from './data.js';
import type { ChartOptions } from './options.js';

export type Model =
  | BarModel
  | GroupedBarModel
  | DotModel
  | TimeSeriesModel
  | PartModel
  | DistributionModel
  | ScatterModel
  | HeatmapModel
  | MapModel
  | MetricModel;

export function buildModel(options: ChartOptions): Model {
  const content = chartContent(options);
  switch (options.type) {
    case 'bar':
      return barModel(options, content);
    case 'grouped-bar':
    case 'dot':
      return categoryModel(options, content);
    case 'area':
    case 'line':
      return timeModel(options, content);
    case 'part-to-whole':
      return partModel(options, content);
    case 'histogram':
      return distributionModel(options, content);
    case 'scatter':
      return scatterModel(options, content);
    case 'heatmap':
      return heatmapModel(options, content);
    case 'map':
      return mapModel(options, content);
    case 'metric':
      return metricModel(options, content);
    default:
      throw new TypeError('Unsupported chart type.');
  }
}
