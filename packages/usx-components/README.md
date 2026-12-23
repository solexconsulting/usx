# Component workflow

Each [src](src) directory owns one component across renderers. Start with [Search](src/search) for a small example or [DataTable](src/data-table) for an enhancer and grouped stories. This workspace is private.

## Add a component

From the repository root, run `pnpm new-component MyField forms`. The optional [group](../../scripts/lib/story-groups.js) defaults to `data`. The scaffold creates the source folder and initial snapshots, registers Sass, and regenerates React exports and contracts.

## Edit and verify

| Change | Source of truth | Next step from the repository root |
| --- | --- | --- |
| React markup | `src/<name>/<Name>.tsx` | Run `pnpm generate:exports` when entry points change. |
| Django markup | `src/<name>/<name>.django.html` and [shared Python runtime](../../apps/storybook-django/project/components) | Run `pnpm generate:django` before packaging. |
| Design recommendations | `src/<name>/guidance.json` and [guidance schema](guidance.schema.json) | [Author guidance](#design-guidance), run `pnpm validate:configs` and `pnpm test:contracts`. |
| Props, examples or behavior metadata | `src/<name>/config.json` and [schema](config.schema.json) | Update the contract version, run `pnpm generate:contracts` and `pnpm test:contracts`. See [authoring rules](../usx-contracts/README.md#development). |
| Sass and browser behavior | `_<name>.scss` and `<name>.mjs` in the component folder | Use relative imports. Register public modules in [package exports](../usx/package.json) and core modules in the [JS entry](../usx/src/js/index.mjs). Run `pnpm --filter @solexllc/usx test`. |
| Examples and interaction tests | `<name>.html` for reference markup and `stories/` for examples | Follow the [story conventions](../../apps/storybook/README.md#author-stories). |

Keep equivalent React and Django inputs in sync. After rendering changes, [refresh affected snapshots and run parity](../../docs/snapshots.md). Use `pnpm validate:configs` to catch missing files, invalid references and stale generated entries.

Commit changed React exports, the [contract manifest](../usx-contracts/src/contracts.js) and component snapshots. The build stages Sass and JS in `packages/usx/src/generated/`. Edit the original files here. The generated Django package and `dist/` outputs are local build products.

Choose the [release packages](../../docs/releases.md) that ship the change.

## Design guidance

Write guidance once for all renderers using [Combobox](src/combobox/guidance.json) as an example. Replace every scaffold TODO before validation. Describe a concrete task, name alternatives by contract key and explain when each is a better fit. Include specific practices to follow and mistakes to avoid. Add content, accessibility or responsive advice where the component needs it. Cite original sources and check recommendations against USX behavior.

Storybook shows guidance below the primary example in Docs. Parts without Docs appear under their nearest documented parent. The [shared guides and comparisons](design-guidance.json) group components by task and reuse their `whenToUse` text. Keep universal advice there and implementation details in the existing technical docs.

Guidance ships through [separate contracts exports](../usx-contracts/README.md#design-guidance). Editorial changes leave component versions unchanged. Add a contracts changeset for published updates.

## Integration guides

- [Avatar](src/avatar/README.md) · [Indicator](src/indicator/README.md) · [Page](src/page/README.md) · [Select](src/select/README.md) · [Toggle](src/toggle/README.md)
- [Chat](src/chat/README.md) · [ChatComposer](src/chat-composer/README.md)
- [DataTable](src/data-table/README.md) · [Pagination](src/pagination/README.md)
