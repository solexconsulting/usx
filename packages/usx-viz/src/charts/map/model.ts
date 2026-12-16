import { geoArea } from 'd3';
import {
  formatValue,
  nonNegative,
  nullableNumber,
  option,
  rowsExtent,
  text,
  unique,
  valueSeries,
  type ChartContent,
  type ChartModel,
} from '../../data.js';
import type { MapChartOptions, RegionGeometry } from '../../options.js';

interface MapRegion {
  id: string;
  label: string;
  value: number | null;
  geometry: RegionGeometry;
  center?: [number, number];
}

export interface MapModel extends ChartModel {
  type: 'map';
  variant: NonNullable<MapChartOptions['variant']>;
  projection: NonNullable<MapChartOptions['projection']>;
  panZoom: boolean;
  observationSource: 'points' | 'regions';
  regions: MapRegion[];
  points: { id: string; label: string; value: number | null; coordinates: [number, number] }[];
}

function readPosition(position: readonly number[]): [number, number] {
  if (!Array.isArray(position) || position.length < 2) {
    throw new TypeError('Map coordinates require longitude and latitude.');
  }
  const [longitude, latitude] = position;
  if (
    !Number.isFinite(longitude) ||
    Math.abs(longitude) > 180 ||
    !Number.isFinite(latitude) ||
    Math.abs(latitude) > 90
  ) {
    throw new RangeError('Map coordinates must be longitude and latitude in degrees.');
  }
  return [longitude, latitude];
}

function readPolygon(polygon: number[][][]): number[][][] {
  if (!Array.isArray(polygon) || !polygon.length) {
    throw new TypeError('A map polygon requires at least one ring.');
  }
  const rings = polygon.map((ring) => {
    if (!Array.isArray(ring) || ring.length < 4) {
      throw new TypeError('A map polygon ring requires at least four positions.');
    }
    const positions = ring.map(readPosition);
    const [longitude, latitude] = positions[0];
    const [lastLongitude, lastLatitude] = positions[positions.length - 1];
    if (longitude !== lastLongitude || latitude !== lastLatitude) {
      throw new TypeError('Map polygon rings must be closed.');
    }
    return positions;
  });
  // D3 uses clockwise exterior rings for polygons smaller than a hemisphere.
  return geoArea({ type: 'Polygon', coordinates: rings }) > 2 * Math.PI
    ? rings.map((ring) => ring.reverse())
    : rings;
}

function readRegionGeometry(geometry: RegionGeometry): RegionGeometry {
  if (geometry?.type === 'Polygon') {
    return { type: 'Polygon', coordinates: readPolygon(geometry.coordinates) };
  }
  if (geometry?.type === 'MultiPolygon') {
    if (!Array.isArray(geometry.coordinates) || !geometry.coordinates.length) {
      throw new TypeError('A map multipolygon requires at least one polygon.');
    }
    return { type: 'MultiPolygon', coordinates: geometry.coordinates.map(readPolygon) };
  }
  throw new TypeError('Map regions require polygon geometry.');
}

export function mapModel(options: MapChartOptions, content: ChartContent): MapModel {
  const variant = option(
    options.variant ?? 'choropleth',
    ['choropleth', 'proportional', 'point', 'bubble', 'regional'],
    'map variant'
  );
  const projection = option(
    options.projection ?? 'equal-earth',
    ['equal-earth', 'mercator', 'albers-usa'],
    'projection'
  );
  const panZoom = options.panZoom ?? false;
  if (typeof panZoom !== 'boolean') throw new TypeError('Map panZoom must be a boolean.');
  const sizes = variant === 'proportional' || variant === 'bubble';
  const regions = (options.regions ?? []).map(({ id, label, geometry, center, value }) => {
    return {
      id: text(id, 'Region id'),
      label: text(label, 'Region label'),
      geometry: readRegionGeometry(geometry),
      center: center && readPosition(center),
      value: nullableNumber(value ?? null, 'Region value'),
    };
  });
  const points = (options.points ?? []).map((point) => ({
    id: text(point.id, 'Location id'),
    label: text(point.label, 'Location label'),
    coordinates: readPosition(point.coordinates),
    value: nullableNumber(point.value ?? null, 'Location value'),
  }));
  unique(
    regions.map(({ id }) => id),
    'Region identifiers'
  );
  unique(
    points.map(({ id }) => id),
    'Location identifiers'
  );
  const showPoints =
    variant === 'point' ||
    variant === 'bubble' ||
    (variant === 'proportional' && points.length > 0);
  const rows = showPoints
    ? points.map(({ id, label, coordinates: [longitude, latitude], value }) => {
        const location =
          'Longitude ' +
          formatValue(content, longitude) +
          '. Latitude ' +
          formatValue(content, latitude);
        const cells = [
          formatValue(content, value),
          formatValue(content, longitude),
          formatValue(content, latitude),
        ];
        return {
          key: id,
          label,
          values: [sizes ? nonNegative(value, 'Map symbol size') : value],
          cells,
          readings: [location + '. ' + content.valueLabel + ' ' + cells[0]],
        };
      })
    : regions.map(({ id, label, value }) => ({
        key: id,
        label,
        values: [sizes ? nonNegative(value, 'Map symbol size') : value],
      }));
  const rowLabel = showPoints ? 'Location' : 'Region';
  return {
    ...content,
    type: 'map',
    variant,
    projection,
    panZoom,
    observationSource: showPoints ? 'points' : 'regions',
    regions,
    points,
    rowLabel,
    rows,
    series: valueSeries(content),
    extent: rows.length ? (rowsExtent(rows) ?? [0, 0]) : null,
    headers: [rowLabel, content.valueLabel, ...(showPoints ? ['Longitude', 'Latitude'] : [])],
  };
}
