import { componentContracts } from '../../../usx-contracts/src/contracts.js';

export function componentStory(importPath) {
  const match = importPath?.match(/usx-components\/src\/([^/]+)\/stories\/[^/]+\.(React|Django|HTML)\.stories\./);
  if (match) return { name: match[1], renderer: match[2] };
}

// Use the actual Storybook catalog, including any development filters.
export function guidanceIndex(entries) {
  const components = {};
  const guides = new Set();
  for (const [name, contract] of Object.entries(componentContracts.components)) {
    components[name] = {
      label: contract.renderers.react.export,
      parents: contract.parents ?? [],
      docs: {},
      examples: {},
    };
  }
  for (const { importPath, type, id, title } of Object.values(entries)) {
    if (type === 'story' && title?.startsWith('Design guidance/')) guides.add(id);
    const story = componentStory(importPath);
    if (!story) continue;
    const { name, renderer } = story;
    const component = components[name];
    if (!component) continue;
    if (type === 'docs') component.docs[renderer] = id;
    else if (type === 'story') component.examples[renderer] ??= id;
  }
  return { components, guides };
}

// A scaffold may still contain a placeholder until its author fills in the guidance.
export function componentLink(components, name, renderer) {
  if (!Object.hasOwn(components, name)) return { label: name };
  const { label, docs, examples } = components[name];
  const id = docs[renderer] ?? docs.React ?? docs.Django ?? docs.HTML;
  const example = examples[renderer] ?? examples.React ?? examples.Django ?? examples.HTML;
  if (id) return { label, href: `./?path=/docs/${id}` };
  if (example) return { label, href: `./?path=/story/${example}` };
  return { label };
}

// Include nested parts once, stopping at the next standalone Docs page.
export function partsOf(components, name, renderer) {
  const found = new Set([name]);
  for (const parent of found) {
    for (const [key, entry] of Object.entries(components)) {
      if (entry.parents.includes(parent) && !entry.docs[renderer]) found.add(key);
    }
  }
  found.delete(name);
  return [...found];
}
