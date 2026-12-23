# Component source

Pick a folder under [src](src). [Search](src/search) has a small example of each renderer, the style partial, metadata, snapshots and stories. [Data Table](src/data-table) also has a browser enhancer and grouped stories.

- Run `pnpm new-component MyComponent` at the repo root to create a folder and register the React exports, Sass and contract.
- Name a component's optional assets `_<name>.scss` and `<name>.mjs`. Use relative imports for other component assets. The USX build stages them together in a flat directory. Register a new enhancer in [the JS entry point](../usx/src/js/index.mjs) and [package exports](../usx/package.json) as needed.
- Optionally specify the Storybook group, e.g. `pnpm new-component MyField forms`. Choose `actions`, `data` (default), `feedback`, `forms`, `layout` or `navigation`.
- Keep the React and Django story titles and export names in sync. Put browser checks in the HTML story. [Storybook setup](../../apps/storybook/README.md) covers focused development.
- After changes to rendering, [refresh the snapshots](../../docs/snapshots.md) and run `pnpm test`.

This workspace is private. Choose the [release packages](../../docs/releases.md) affected by your edit.
