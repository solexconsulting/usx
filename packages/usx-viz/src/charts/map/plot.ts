import { geoAlbersUsa, geoEqualEarth, geoMercator, geoPath, select } from 'd3';
import { renderBars } from '../category/plot.js';
import { svgLayer, type PlotLayers } from '../../rendering/layers.js';
import { intensity } from '../../rendering/intensity.js';
import type { MapModel } from './model.js';

export function renderMap(
  plot: HTMLElement,
  model: MapModel,
  availableWidth: number,
  layers: PlotLayers
) {
  if (!model.extent) return;
  const width = Math.max(240, availableWidth);
  const height = Math.max(224, Math.min(410, width * 0.6));
  const regions = model.regions.map(({ geometry }) => geometry);
  const locations = model.points.map(({ coordinates }) => coordinates);
  const pointsOnMap = model.observationSource === 'points';
  if (!regions.length && !pointsOnMap) return;
  const projection = {
    'equal-earth': geoEqualEarth,
    mercator: geoMercator,
    'albers-usa': geoAlbersUsa,
  }[model.projection]();
  const coordinates =
    locations.length === 1 && !regions.length
      ? [
          locations[0],
          [locations[0][0] > 170 ? locations[0][0] - 0.1 : locations[0][0] + 0.1, locations[0][1]],
        ]
      : locations;
  const geometry = {
    type: 'GeometryCollection' as const,
    geometries: [
      ...regions,
      ...(pointsOnMap ? [{ type: 'MultiPoint' as const, coordinates }] : []),
    ],
  };
  projection.fitExtent(
    [
      [22, 15],
      [width - 22, height - 15],
    ],
    geometry
  );
  if (!Number.isFinite(projection.scale())) projection.scale(1).translate([width / 2, height / 2]);
  const path = geoPath(projection);
  const svg = select(plot)
    .append('svg')
    .attr('class', 'usx-viz__chart-svg display-block maxw-full height-auto')
    .attr('viewBox', '0 0 ' + width + ' ' + height)
    .attr('width', width)
    .attr('height', height);
  const choropleth = model.variant === 'choropleth' || model.variant === 'regional';
  const frame = svg.node()!;
  const content = model.panZoom
    ? svg.append('g').attr('class', 'usx-viz__map-geometry').node()!
    : frame;
  const regionsLayer = svgLayer(content, layers, choropleth ? 'marks' : 'gridlines');
  for (const [index, geometry] of regions.entries()) {
    const value = model.regions[index].value;
    regionsLayer
      .append('path')
      .attr('class', choropleth ? 'usx-viz__shade' : 'usx-viz__map-base')
      .classed('usx-viz__shade--missing', choropleth && value === null)
      .attr('data-viz-row', pointsOnMap ? null : index)
      .attr('data-viz-series', pointsOnMap ? null : 0)
      .attr('d', path(geometry))
      .style(
        '--usx-viz-intensity',
        choropleth && value !== null ? intensity(model.extent, value) : '0%'
      );
  }
  if (layers.has('marks') && (pointsOnMap || model.variant === 'proportional')) {
    const marks = svgLayer(content, layers, 'marks');
    const largest = model.rows.reduce((max, row) => Math.max(max, row.values[0] ?? 0), 0);
    const centers = pointsOnMap
      ? locations.map((location) => projection(location))
      : regions.map((geometry, index) => {
          const center = model.regions[index].center;
          return center ? projection(center) : path.centroid(geometry);
        });
    for (const [index, center] of centers.entries()) {
      if (!center?.every(Number.isFinite)) continue;
      const value = model.rows[index].values[0];
      const radius =
        model.variant === 'point' ? 5 : largest && value ? 19 * Math.sqrt(value / largest) : 2;
      marks
        .append('circle')
        .attr('class', 'usx-viz__mark usx-viz__series--1')
        .attr('data-viz-row', index)
        .attr('data-viz-series', 0)
        .attr('cx', center[0])
        .attr('cy', center[1])
        .attr('r', radius);
    }
  }
  if (model.variant === 'regional') {
    renderBars(
      plot,
      {
        ...model,
        type: 'bar',
        orientation: 'horizontal',
        rows: model.rows.map((row) => ({ ...row, values: [row.values[0]], tickLabel: row.label })),
      },
      layers
    );
  }
  if (model.panZoom && content.childElementCount) return { frame, content, width, height };
}
