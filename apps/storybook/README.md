# Storybook host

Run `pnpm dev` from the repository root to start [Storybook](http://localhost:6006) and watch component assets and theme sources. Run `pnpm storybook:build` for a full static build in `apps/storybook/storybook-static/`.

Switch between React and Django with the toolbar. A disabled choice means that renderer is unavailable. **HTML** shows saved markup and browser checks. React and HTML work without the [Django server](../storybook-django/README.md).

## Focused development

```sh
STORYBOOK_STORY_PATH=components/footer STORYBOOK_TECHNOLOGY=React pnpm dev
STORYBOOK_STORY_PATH=pages pnpm dev
```

Use either filter or both. `components/<name>` selects a component folder. Other paths are relative to [shared stories](../../packages/usx-stories/src). `STORYBOOK_TECHNOLOGY` accepts `React`, `Django` or `HTML`. Stories without a technology suffix and imported dependencies can still load. Restart after changing filters. Production builds always include the full catalog.

## Author stories

- Put component stories in `packages/usx-components/src/<name>/stories/`. Use `Components/<group>/<component>` for both renderers and append `/HTML` for snapshots. Pick one [purpose group](../../scripts/lib/story-groups.js).
- Match React and Django export names. Preserve explicit story IDs when changing navigation so bookmarks and renderer switching keep working. Put [play tests](../../docs/snapshots.md) on HTML stories only.
- Use `packages/usx-stories/src/` for shared guides, foundations, design guidance, patterns, pages, visualizations, behavior and workshop tools. Keep reusable loading, empty and error states with patterns. Give standalone guides the final segment of their title as the story name and omit `autodocs`.

Search, table and workflow examples use local data. Reloading resets in-memory changes. Table exports download JSON. Login and provider buttons simulate actions. Applications supply authentication, persistence and provider branding.

## Host configuration

[main.js](.storybook/main.js) resolves theme modules through pnpm symlinks. Configure project-wide Sass overrides before styles load via Vite SCSS `additionalData`. The preview loads precompiled USWDS CSS and the [themed USX overlay](../../packages/usx-theme/README.md). See [responsive layout](../../packages/usx-react/README.md#responsive-layout) for breakpoint and gutter settings.

Vite handles JS, story and CSS updates. The host polls mounted files and uses a full reload for package Sass changes. Run `pnpm --filter @solexllc/storybook test` for indexing, renderer switching and layout checks.
