# Snapshots and renderer parity

Run commands from the repository root. Commit reviewed `*.react-snapshot.html` and `*.django-snapshot.html` files beside the component templates. Saved results in `reports/` stay local.

## Check without servers

| Command | What it checks |
| --- | --- |
| `pnpm test:parity` | Renders contract examples and [regression fixtures](../scripts/tests/fixtures/renderer-parity/README.md) through both renderers, then compares saved snapshots if direct parity passes. Included in `pnpm test`. |
| `pnpm snapshots:check` | Compares committed React and Django snapshots only. |
| `pnpm test:snapshot-tooling` | Tests the tooling itself. |
| `pnpm snapshots report` | Rebuilds the report from saved results. Unset `STORYBOOK_URL` for offline use. |

Direct parity uses the [Django virtual environment](../apps/storybook-django/README.md) or the interpreter named by `USX_TEST_PYTHON`. Fix renderer differences at the source and add a fixture for the failing input.

## Refresh changed components

Start [Storybook](../apps/storybook/README.md) and [Django](../apps/storybook-django/README.md) in separate terminals. The shorthand scripts default to a development host. For local servers, run the following in a third terminal with Playwright Chromium available.

```sh
export STORYBOOK_URL=http://localhost:6006
export DJANGO_RENDER_URL=http://localhost:9090
pnpm snapshots refresh drawer
pnpm test:parity
```

Set `PLAYWRIGHT_CHROMIUM_PATH` to use an existing Chromium executable. Replace `drawer` with several names or `--all`. Use `pnpm snapshots generate drawer` to regenerate markup only, or `pnpm snapshots plays drawer` to run the HTML **All Variants** browser checks and update the report. See `pnpm snapshots help` for filters and individual renderer options.

**Workshop → Snapshot Tests** reads `reports/snapshot-report.json`. **Not run** means no saved result. **Stale** means inputs changed, possibly through a shared dependency. Rerun the affected check. Rebuilding the report alone leaves those results unchanged. Direct parity records failures with the inputs and markup excerpts.
