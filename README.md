# USX

USX is a token-driven design system platform for building extensible agency design systems and component libraries based on USWDS.

This repository builds styles and wrappers on top of USWDS conventions. The platform packages do not bundle USWDS for downstream clients; consuming applications are responsible for including USWDS stylesheets themselves.

The repository is organized as a monorepo so teams can define design tokens once and reuse them across framework packages, documentation apps, and implementation examples.

The [component state reference](docs/component-state.md) describes controlled React props, initial Django values, and state managed by component enhancers.

## Asset Deployment

`usxBaseUrl` is the static asset root, independent of the application's router
base. No setting is needed for the default root asset paths; `window.usxBaseUrl`
is an optional override for assets hosted elsewhere.
Django uses `STATIC_URL`. See the [asset URL and subpath deployment guide](packages/usx-react/README.md#asset-urls-and-subpath-deployment)
for setup, asset publishing, SSR, and CSS/font URL requirements.

## Repository structure

### `packages/`

Reusable libraries that power the platform:

- `usx-theme/` (`@solexllc/usx-theme`): source design tokens (color, spacing, radius, typography), compiled outputs (CSS variables, JS exports, theme manifest), and opt-in prebuilt themes (`@solexllc/usx-theme/themes`)
- `usx/` (`@solexllc/usx`): compiled USWDS-based component styles (`.usx-*`), themeable via `usx-theme`
- `usx-uswds-fixes/` (`@solexllc/usx-uswds-fixes`): small SCSS patches/overrides layered on top of upstream USWDS
- `usx-react/` (`@solexllc/usx-react`): React component wrappers, each co-located with its Django template, canonical static HTML, and `config.json` prop schema — see [packages/usx-react/README.md](packages/usx-react/README.md)
- `usx-contracts/` (`@solexllc/usx-contracts`): generated CMS contract manifest aggregated from every component's `config.json` — see [packages/usx-contracts/README.md](packages/usx-contracts/README.md)
- `usx-django/` (`solex-usx-django` on PyPI): installable Django templates, block tags, and component contracts; see [packages/usx-django/README.md](packages/usx-django/README.md) for installation and publishing
- `usx-stories/` (`@solexllc/usx-stories`): Storybook stories and story-rendering helpers (dev-infra only, not published)
- [@solexllc/usx-viz](packages/usx-viz/README.md) provides a catalog of browser-only D3 charts with USX theming and accessible data views.

### `apps/`

Applications used to develop and document the system:

- `storybook/`: the Storybook host — renders React, static HTML, and Django-rendered stories for every component in `packages/usx-react`. See [apps/storybook/README.md](apps/storybook/README.md)
- `storybook-django/`: a Django project that renders `*.django.html` templates on demand over HTTP, so Storybook's "Django" stories can fetch real server-rendered markup
- `docs/`: platform documentation site (guides, usage, design guidelines) — not yet built out

### `examples/`

Reference implementations that demonstrate integration patterns (currently stubs, not yet built out):

- `django-demo/`: example Django application using platform packages
- `react-demo/`: example React application using platform packages

### `deploy/`

Docker artifacts (Dockerfiles, nginx/gunicorn config, `docker-compose.yml`) for running the Storybook and Django apps in containers.

### `scripts/`

Repo-wide tooling: component scaffolding (`new-component.js`), the `packages/usx-react` export barrel and CMS contract generators (`generate-exports.js`, `generate-contracts.js`), and the metadata validator (`validate-configs.js`). All share `scripts/lib/component-configs.js`.

## Run commands from root

```bash
pnpm install
pnpm dev             # tokens watcher + Storybook dev server (http://olsonhome-macpro:6006)
pnpm build           # build every package (pnpm -r build)
pnpm test            # validate component metadata, then run every package's tests
pnpm test:parity     # run direct parity, update Snapshot report, compare renderer snapshots
pnpm lint            # eslint + stylelint across the repo
pnpm format          # prettier --write .
pnpm storybook:build # static Storybook build (used by deploy/storybook/Dockerfile)
```

Component tooling:

```bash
pnpm new-component <Name>   # scaffold a component across usx-react, usx and usx-stories
pnpm generate:exports       # regenerate packages/usx-react/src/index.js
pnpm generate:contracts     # regenerate packages/usx-contracts/src/contracts.js
pnpm generate:django        # stage the Python package from canonical sources
pnpm validate:configs       # schema + cross-ref + file-presence + generated-file freshness
```

`generate:exports` and `generate:contracts` write committed files; `validate:configs`
(and therefore `pnpm test`) fails if either is out of date.

The [shared parity tests](scripts/tests/fixtures/renderer-parity/README.md) run
without servers and are included in `pnpm test`. They compare the committed
renderer snapshots and render every contract example plus direct-input regression
cases. Results persist in the Snapshot report with case counts, failure details,
timestamps, and source freshness. Failed runs also update the report; rebuilding
the report does not rerun checks. Add component-specific cases as fixtures rather
than separate package scripts.

Snapshot and play commands (run with Storybook and the Django story server running):

```bash
pnpm snapshots:refresh --all          # regenerate every snapshot, rerun every play, update report
pnpm snapshots:refresh drawer         # do all three for one component
pnpm snapshots:generate --all         # regenerate every React and Django snapshot
pnpm snapshots:generate drawer        # regenerate one component's snapshots
pnpm snapshots:plays --all            # rerun every All Variants play and update report
pnpm snapshots:plays drawer           # rerun one component's plays and update report
pnpm snapshots:report                 # rebuild report from saved results only
pnpm snapshots:check                  # compare React and Django snapshots
```

Pass several component names to any component-scoped command. `STALE` play cells
mean their saved play results no longer match the current inputs; run
`snapshots:plays` or `snapshots:refresh` for those components. `snapshots:generate`
only writes snapshots; `snapshots:report` only rebuilds the report from saved
results. Neither reruns plays or clears stale play results. `pnpm test:snapshot-tooling`
tests the scripts themselves; it does not run Storybook plays. The commands use
`olsonhome-macpro:6006` and `olsonhome-macpro:9090` by default; set `STORYBOOK_URL`,
`DJANGO_RENDER_URL`, or `PLAYWRIGHT_CHROMIUM_PATH` to override them.

## Local development

```bash
pnpm install
pnpm dev
```

`pnpm dev` runs the `usx-theme` build watcher alongside the Storybook dev server;
Storybook compiles the USX Sass itself and reloads on any change under
`packages/*/src`. The Django-rendered stories additionally require the Django
dev server from `apps/storybook-django` to be running separately (see that
app's `requirements.txt` for setup) — React and HTML stories work without it.

## Releasing packages

Publishing to npm and PyPI uses the same [Changesets](https://github.com/changesets/changesets)
release PR and `.github/workflows/release.yml`. Django has its own version tracked
by the private `@solexllc/usx-django` workspace entry; that entry is never published
to npm. See [Django release setup](packages/usx-django/README.md#building-and-publishing)
for the one-time PyPI Trusted Publisher configuration.

1. **Describe your change.** After making a change to a publishable package
   (`usx`, `usx-contracts`, `usx-react`, `usx-theme`, `usx-uswds-fixes`, `usx-viz`, or `usx-django`), run:

   ```bash
   pnpm changeset
   ```

   Select the affected package(s), pick a semver bump (patch/minor/major), and
   write a short summary. Commit the generated `.changeset/*.md` file along
   with your code change and push to `main`. Include `@solexllc/usx-django` for
   changes to Django templates, component configs, or the shared Python runtime;
   also include `@solexllc/usx-contracts` to publish the updated Django version in
   its manifest. CSS/JS-only changes do not need a Django release.

2. **CI opens a "Version Packages" PR.** Seeing a pending changeset file, the
   release workflow bumps the affected `package.json` versions, writes/updates
   each package's `CHANGELOG.md`, deletes the consumed changeset file, and
   opens (or updates) a PR titled **Version Packages** on the
   `changeset-release/main` branch. The version command also synchronizes Django's
   `pyproject.toml` and regenerates the contract manifest. Nothing is published yet.

3. **Merge that PR when you're ready to release.** Merging it is itself a push
   to `main`. With no changesets left pending, the workflow instead runs
   `changeset publish`, which publishes only the packages whose version isn't
   already on the npm registry (via OIDC trusted publishing — no npm token
   needed) and creates matching GitHub Releases. Django then checks PyPI for its
   version. An unpublished or incomplete version is built, installed in an isolated
   environment, tested, and published using PyPI Trusted Publishing.

Already published versions are skipped. A push with no pending changesets can
also retry an interrupted release; re-running the workflow does not overwrite
existing distributions. Published changelogs are rendered in Storybook under
**Documentation / Release Notes** — restart the Storybook dev server after
pulling a release merge, since its `CHANGELOG.md` lookup is resolved at
server start.
