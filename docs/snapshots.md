# Snapshots and renderer parity

Run commands from the repository root. Component snapshots live beside their templates in
`packages/usx-components/src/<name>/`. Keep browser checks on the HTML stories in
`stories/`. The saved report appears under **Workshop → Snapshot Tests**.

The [shared parity tests](../scripts/tests/fixtures/renderer-parity/README.md) run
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
