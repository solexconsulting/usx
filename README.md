# USX

USX adds themed components, browser behavior and charts to the U.S. Web Design System (USWDS). Applications load USWDS CSS before USX styles.

## Use USX

| Task | Guide |
| --- | --- |
| Choose a component | Storybook → Design guidance → Essentials · [Guidance for editors and agents](packages/usx-contracts/README.md#design-guidance) |
| Render components | [React](packages/usx-react/README.md) · [Django](packages/usx-django/README.md) · [State and events](docs/component-state.md) |
| Style and initialize markup | [Sass, JavaScript and icons](packages/usx/README.md) · [Themes](packages/usx-theme/README.md) · [USWDS fixes](packages/usx-uswds-fixes/README.md) |
| Build a CMS or dynamic renderer | [Component contracts](packages/usx-contracts/README.md) |
| Visualize data | [Charts](packages/usx-viz/README.md) · [Accessibility audit](packages/usx-viz/ACCESSIBILITY.md) |

## Develop locally

Use the Node version in [`.nvmrc`](.nvmrc) and the `packageManager` version in [package.json](package.json). Run commands from the repository root unless a guide specifies another directory.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Open [Storybook](http://localhost:6006). [Set up Django](apps/storybook-django/README.md) for Django previews and parity tests. Only live previews and snapshot generation need the Django server.

## Change the library

- Start with the [component workflow](packages/usx-components/README.md) for source locations, generators and targeted checks.
- Use the [Storybook host guide](apps/storybook/README.md) for focused development and [snapshot guide](docs/snapshots.md) for parity and browser checks.
- Run `pnpm test` for the full suite and `pnpm build` for workspace builds.
- Follow [package releases](docs/releases.md) for npm and PyPI or [deployment](deploy/README.md) for the two application images.
