# USX

USX builds on the U.S. Web Design System. It provides theme tokens, styles, React components and Django templates. Applications supply their own USWDS stylesheets.

## Get running

Use the Node version in `.nvmrc` and the pnpm version in `package.json`.

```sh
pnpm install
pnpm dev
```

Open [Storybook](http://localhost:6006). For Django previews and renderer parity tests, also [set up the Django app](apps/storybook-django/README.md).

## Working on a component?

Start in [packages/usx-components](packages/usx-components/README.md). Each folder holds the React implementation, templates, config, snapshots and any component styles, enhancers, docs and stories. [Search](packages/usx-components/src/search) is a small example.

```sh
pnpm new-component MyComponent
pnpm generate:exports
pnpm generate:contracts
pnpm generate:django
pnpm validate:configs
pnpm test
pnpm build
```

Commit the generated React exports and contract manifest when they change. Edit Sass and enhancers in the component folder. The build and dev watcher copy them into `packages/usx/src/generated/`.

## Find your way around

- [Storybook](apps/storybook/README.md) hosts the catalog. [usx-stories](packages/usx-stories/src) holds guides, patterns, pages, charts, workshop tools and shared helpers.
- [React](packages/usx-react/README.md), [Django](packages/usx-django/README.md) and [CMS contracts](packages/usx-contracts/README.md) use the shared component source.
- [Styles and JavaScript](packages/usx/README.md), [themes](packages/usx-theme/README.md), [USWDS fixes](packages/usx-uswds-fixes/README.md) and [charts](packages/usx-viz/README.md) each have their own package.
- [Component state](docs/component-state.md) and [asset URLs](packages/usx-react/README.md#asset-urls-and-subpath-deployment) cover integration details.
- [Snapshots and parity](docs/snapshots.md), [releases](docs/releases.md) and [deployment](deploy/README.md) cover testing and shipping.
