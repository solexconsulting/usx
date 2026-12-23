const UNENHANCED = 'Behavior/Unenhanced';

export function renderer(entry) {
  if (entry?.title !== UNENHANCED && !entry?.title?.startsWith('Components/')) return undefined;
  return entry.importPath?.match(/\.(React|Django)\.stories\.[jt]sx?$/)?.[1]?.toLowerCase();
}

// Unenhanced exports include the renderer in their bookmarked IDs
// (AccordionReact, AccordionDjango) but share a single display name.
function variant(entry) {
  return entry.title === UNENHANCED ? entry.name : entry.exportName;
}
export function counterpart(entries, current, technology) {
  if (!renderer(current)) return undefined;
  return Object.values(entries).find((entry) =>
    entry.title === current.title && entry.type === current.type &&
    renderer(entry) === technology && variant(entry) === variant(current)
  );
}

export function sidebarFilter(active, entries) {
  const available = new Set(Object.values(entries).filter((item) => renderer(item) === active)
    .map((item) => item.title));
  return (item) => {
    const kind = renderer(item);
    return !kind || kind === active || !available.has(item.title);
  };
}
