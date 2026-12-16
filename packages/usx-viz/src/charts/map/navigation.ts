import { select, zoom, zoomIdentity } from 'd3';
import type { renderMap } from './plot.js';

const maxScale = 8;
const tolerance = 0.000001;
const directionOffsets = {
  up: [0, 1],
  down: [0, -1],
  left: [1, 0],
  right: [-1, 0],
} as const;

export type ChartMapDirection = keyof typeof directionOffsets;

export interface ChartMapView {
  readonly scale: number;
  readonly canZoomIn: boolean;
  readonly canZoomOut: boolean;
  readonly canPan: Readonly<Record<ChartMapDirection, boolean>>;
}

/** Navigation for a mounted map plot. Its view is null while no zoomable map is present. */
export interface ChartMapNavigation {
  getView(): ChartMapView | null;
  subscribe(listener: () => void): () => void;
  zoomIn(): void;
  zoomOut(): void;
  pan(direction: ChartMapDirection): void;
  reset(): void;
}

type MapCanvas = NonNullable<ReturnType<typeof renderMap>>;

export function createMapNavigation(clearPreview: () => void) {
  const changes = new EventTarget();
  let transform = zoomIdentity;
  let binding:
    | {
        canvas: MapCanvas;
        selection: ReturnType<typeof select<SVGSVGElement, unknown>>;
        behavior: ReturnType<typeof zoom<SVGSVGElement, unknown>>;
      }
    | undefined;

  function announceView() {
    changes.dispatchEvent(new Event('change'));
  }

  function scaleBy(factor: number) {
    if (binding) binding.selection.call(binding.behavior.scaleBy, factor);
  }

  const navigation: ChartMapNavigation = {
    getView() {
      if (!binding) return null;
      const { width, height } = binding.canvas;
      const { k, x, y } = transform;
      return {
        scale: k,
        canZoomIn: k < maxScale,
        canZoomOut: k > 1,
        canPan: {
          up: y < -tolerance,
          down: y > height * (1 - k) + tolerance,
          left: x < -tolerance,
          right: x > width * (1 - k) + tolerance,
        },
      };
    },
    subscribe(listener) {
      changes.addEventListener('change', listener);
      return () => changes.removeEventListener('change', listener);
    },
    zoomIn: () => scaleBy(2),
    zoomOut: () => scaleBy(0.5),
    pan(direction) {
      if (!binding) return;
      const [x, y] = directionOffsets[direction];
      const { width, height } = binding.canvas;
      binding.selection.call(
        binding.behavior.translateBy,
        (x * width) / (4 * transform.k),
        (y * height) / (4 * transform.k)
      );
    },
    reset() {
      if (binding) binding.selection.call(binding.behavior.transform, zoomIdentity);
    },
  };

  return {
    navigation,
    setCanvas(canvas?: MapCanvas, preserveView = false) {
      const previous = binding?.canvas;
      if (binding) {
        binding.selection.on('.zoom', null);
        binding.behavior.on('.map', null);
        binding = undefined;
      }
      if (!canvas) {
        transform = zoomIdentity;
        if (previous) announceView();
        return;
      }

      const { frame, content, width, height } = canvas;
      const extent: [[number, number], [number, number]] = [
        [0, 0],
        [width, height],
      ];
      const initial =
        preserveView && previous
          ? zoomIdentity
              .translate(
                transform.x * (width / previous.width),
                transform.y * (height / previous.height)
              )
              .scale(transform.k)
          : zoomIdentity;
      const behavior = zoom<SVGSVGElement, unknown>()
        .extent(extent)
        .translateExtent(extent)
        .scaleExtent([1, maxScale])
        .clickDistance(4)
        .filter((event) =>
          event.type === 'touchstart'
            ? event.touches.length > 1 || transform.k > 1
            : event.type === 'mousedown' && event.button === 0 && !event.ctrlKey && transform.k > 1
        )
        .on('zoom.map', ({ transform: next }) => {
          transform = next;
          content.setAttribute('transform', next.toString());
          frame.toggleAttribute('data-viz-map-zoomed', next.k > 1);
          clearPreview();
        })
        .on('end.map', announceView);
      const selection = select(frame)
        .classed('usx-viz__map-interactive usx-overflow-hidden', true)
        .call(behavior)
        .on('wheel.zoom', null)
        .on('dblclick.zoom', null)
        .style('-webkit-tap-highlight-color', null);
      binding = { canvas, selection, behavior };
      selection.call(behavior.transform, initial);
    },
  };
}
