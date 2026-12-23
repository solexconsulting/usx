# Renderer parity fixtures

Add a `.jsx` fixture here for a component-specific regression. Run `pnpm test:parity` from the repository root. See [setup and reports](../../../../docs/snapshots.md).

The [runner](../../renderer-parity.mjs) already compares every contract example with the same asset root and a strict comparator. Snapshot expectations do not exempt direct cases. Only slots decode HTML into equivalent React nodes. Ordinary strings stay strings.

Each fixture exports an array of component groups:

```jsx
export default [{
  component: 'tag',
  bases: [{ children: 'Status' }],
  edges: [{ children: 0 }],
  cases: [{ label: 'custom class', props: { className: 'host-tag' } }],
}];
```

For each base, the runner also varies contract booleans, select options, empty
strings/arrays, and scalar slots. Edges extend the first base. Named cases use
their supplied props directly. Optional `reactProps` supports equivalent React
nodes and Django HTML in composition slots. Component-specific setup belongs in
fixtures.
Use `safeProps: ['title']` on a named case to pass explicitly trusted Django
markup for a slot. Without it, Django receives an ordinary string, which may be
escaped by the component.
