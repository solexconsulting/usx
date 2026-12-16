import { select, utcMonday } from 'd3';
import { axisTextScale, fitSvgLabel } from '../../rendering/axes.js';
import { svgLayer, type PlotLayers } from '../../rendering/layers.js';
import { intensity } from '../../rendering/intensity.js';
import { calendarPosition, type HeatmapModel } from './model.js';

function keepVisible(viewport: HTMLElement, left: number, right: number) {
  if (left < viewport.scrollLeft) viewport.scrollLeft = Math.max(0, left - 8);
  else if (right > viewport.scrollLeft + viewport.clientWidth) {
    viewport.scrollLeft = right - viewport.clientWidth + 8;
  }
}

function layoutHeatmap(
  plot: HTMLElement,
  frame: SVGSVGElement,
  model: HeatmapModel,
  availableWidth: number,
  layers: PlotLayers
) {
  const calendar = model.variant === 'calendar';
  const start = calendar ? utcMonday(model.rows[0].day!) : undefined;
  const positions = model.rows.map(({ day }, row) =>
    day && start ? calendarPosition(day, start) : [0, row]
  );
  const columns = calendar ? positions.at(-1)![0] + 1 : model.series.length;
  const rows = calendar ? 7 : model.rows.length;
  const textScale = axisTextScale(plot);
  const top = 30 * textScale;

  // Measure labels even when the axes are mounted in a separate plot.
  const axes = select(frame).append('g').attr('data-viz-layer', 'axes');
  const labels = calendar
    ? Array.from({ length: 7 }, (_, index) =>
        new Intl.DateTimeFormat(model.number.resolvedOptions().locale, {
          weekday: 'short',
          timeZone: 'UTC',
        }).format(new Date(Date.UTC(2024, 0, 1 + index)))
      )
    : model.rows.map(({ label }) => label);
  const rowLabels = axes
    .selectAll<SVGTextElement, string>('text.usx-viz__heat-row')
    .data(labels)
    .join('text')
    .attr('class', 'usx-viz__axis usx-viz__heat-row')
    .attr('text-anchor', 'end')
    .text((label) =>
      label.length > (calendar ? 6 : 16) ? label.slice(0, calendar ? 5 : 15) + '…' : label
    );
  const rowLabelWidth = rowLabels
    .nodes()
    .reduce((width, label) => Math.max(width, label.getComputedTextLength()), 0);
  const preferredInset = calendar ? 48 : Math.min(146, Math.max(62, availableWidth / 4));
  const left = Math.max(preferredInset * textScale, rowLabelWidth + 16);
  const minimum = (calendar ? 18 : model.variant === 'annotated' ? 62 : 42) * textScale;
  const cellWidth = Math.max(
    minimum,
    Math.min(144 * textScale, (availableWidth - left - 12) / columns)
  );
  const cellHeight =
    model.variant === 'grid' || calendar ? Math.min(36 * textScale, cellWidth) : 34 * textScale;
  let farRight = left + cellWidth * columns;
  rowLabels.attr('x', left - 8).attr('y', (_, index) => top + (index + 0.64) * cellHeight);

  if (calendar) {
    const month = new Intl.DateTimeFormat(model.number.resolvedOptions().locale, {
      month: 'short',
      timeZone: 'UTC',
    });
    for (const [index, { day }] of model.rows.entries()) {
      if (index && day!.getUTCDate() !== 1) continue;
      const x = left + positions[index][0] * cellWidth;
      const label = axes
        .append('text')
        .attr('class', 'usx-viz__axis')
        .attr('x', x)
        .attr('y', top - 9)
        .text(month.format(day))
        .node()!;
      farRight = Math.max(farRight, x + label.getComputedTextLength());
    }
  } else {
    axes
      .selectAll<SVGTextElement, HeatmapModel['series'][number]>('text.usx-viz__heat-column')
      .data(model.series)
      .join('text')
      .attr('class', 'usx-viz__axis usx-viz__heat-column')
      .attr('text-anchor', 'middle')
      .attr('x', (_, index) => left + (index + 0.5) * cellWidth)
      .attr('y', top - 9)
      .text(({ label }) => label)
      .each(function fitColumnLabel() {
        fitSvgLabel(this, cellWidth - 8);
      });
  }
  if (!layers.has('axes')) axes.remove();
  const width = Math.max(availableWidth, farRight + 12);
  const height = top + rows * cellHeight + 8;
  return { calendar, positions, left, top, cellWidth, cellHeight, width, height };
}

function drawHeatmapCells(
  frame: SVGSVGElement,
  model: HeatmapModel,
  extent: [number, number],
  { calendar, positions, left, top, cellWidth, cellHeight }: ReturnType<typeof layoutHeatmap>,
  layers: PlotLayers
) {
  const marks = svgLayer(frame, layers, 'marks');
  const annotations = svgLayer(frame, layers, 'annotations');

  for (const [row, { values }] of model.rows.entries()) {
    for (const [series, value] of values.entries()) {
      const column = calendar ? positions[row][0] : series;
      const x = left + column * cellWidth;
      const y = top + positions[row][1] * cellHeight;
      const background = value === null ? '0%' : intensity(extent, value);
      marks
        .append('rect')
        .attr('class', 'usx-viz__shade' + (value === null ? ' usx-viz__shade--missing' : ''))
        .attr('data-viz-row', row)
        .attr('data-viz-series', series)
        .attr('x', x + 1)
        .attr('y', y + 1)
        .attr('width', cellWidth - 2)
        .attr('height', cellHeight - 2)
        .style('--usx-viz-intensity', background);

      if (layers.has('annotations') && (value === null || model.variant === 'annotated')) {
        const label =
          value === null
            ? '–'
            : new Intl.NumberFormat(model.number.resolvedOptions().locale, {
                notation: 'compact',
                maximumSignificantDigits: 3,
              }).format(value);
        annotations
          .append('text')
          .attr('class', 'usx-viz__heat-value')
          .attr('text-anchor', 'middle')
          .attr('x', x + cellWidth / 2)
          .attr('y', y + cellHeight * 0.64)
          .attr('data-light-text', String(parseInt(background, 10) >= 72))
          .text(label);
      }
    }
  }
}

export function renderHeatmap(
  plot: HTMLElement,
  model: HeatmapModel,
  availableWidth: number,
  layers: PlotLayers
) {
  if (!model.extent || !model.rows.length) return;

  const svg = select(plot)
    .append('svg')
    .attr('class', 'usx-viz__grouped-chart display-block maxw-none');

  const frame = svg.node()!;
  const layout = layoutHeatmap(plot, frame, model, availableWidth, layers);
  const { width, height, left, calendar, positions, cellWidth } = layout;
  svg
    .attr('viewBox', '0 0 ' + width + ' ' + height)
    .attr('width', width)
    .attr('height', height);
  drawHeatmapCells(frame, model, model.extent, layout, layers);

  return (row: number, series: number) => {
    const x = left + (calendar ? positions[row][0] : series) * cellWidth;
    keepVisible(plot, x, x + cellWidth);
  };
}
