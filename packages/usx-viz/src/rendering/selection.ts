import { select } from 'd3';

let nextClipId = 0;
const outlineClips = new WeakMap<Element, SVGClipPathElement>();

function clipMarkStroke(mark: Element) {
  const svg = mark.closest('svg');
  if (!svg || !mark.matches('circle, path, rect')) return;

  const id = 'usx-viz-outline-' + ++nextClipId;
  const clip = select(svg).append('clipPath').attr('id', id).node()!;
  const shape = select(clip).append(mark.localName);
  // The clip follows the mark's transform, so copy only its geometry.
  for (const attribute of ['cx', 'cy', 'r', 'd', 'x', 'y', 'width', 'height', 'rx', 'ry']) {
    shape.attr(attribute, mark.getAttribute(attribute));
  }
  mark.setAttribute('clip-path', 'url(#' + id + ')');
  outlineClips.set(mark, clip);
}

export function setMarkHighlight(mark: Element, state: 'selected' | 'hovered', enabled: boolean) {
  mark.toggleAttribute('data-viz-' + state, enabled);
  const clip = outlineClips.get(mark);

  if (mark.matches('[data-viz-selected], [data-viz-hovered]')) {
    if (!clip) clipMarkStroke(mark);
  } else if (clip) {
    mark.removeAttribute('clip-path');
    clip.remove();
    outlineClips.delete(mark);
  }
}
