# USX reorg · One home for every component

Changing the search box takes a trip through three packages. Let’s make it one folder in the repo and one stop in Storybook.

## One folder to work in

Create a private workspace, `packages/usx-components`. Here’s the whole Search component.

```text
packages/usx-components/src/search/
├── Search.tsx
├── _search.scss
├── search.django.html
├── search.html
├── search.react-snapshot.html
├── search.django-snapshot.html
├── config.json
└── stories/
    ├── Search.React.stories.jsx
    ├── Search.Django.stories.jsx
    └── Search.HTML.stories.jsx
```

Component docs and dedicated JS enhancers go here too. Shared JS, utilities and styles like typography and focus stay in `usx`.

Keep published names and imports stable. Build `usx-react` from the TSX and point Django and contract generators at the new folders. Have `usx` copy Sass and enhancers into their existing paths during builds and watch for edits during development.

## A shorter sidebar

| Section | What goes here |
| --- | --- |
| Start here | Overview, library setup, release notes |
| Foundations | Theme playground, tokens, colors, type, spacing, icons, page anatomy |
| Components | One alphabetical list, with USWDS, USWDS-Inspired and USX badges |
| Patterns | Search Results, form errors and other reusable combinations |
| Pages | Complete examples like Funding Programs, Login and Dashboard |
| Charts | Visualization guide and catalog |
| Workshop | Django workbench, research, unenhanced demos and snapshot reports |

Open **Components → Search → Icon Only**. Switch between React and Django in the toolbar without leaving Icon Only. Disable unavailable choices. Keep **HTML** under Search for markup and snapshot comparisons.

Below the demo, **See the pattern** opens Search Results and **See the full page** opens Funding Programs. Show loading, empty and error states in Patterns so Pages can skip the repeat performances.

## A little housekeeping

- Keep patterns, charts and shared helpers in **`usx-stories`**. Split `src/stories/` into `guides/`, `foundations/` and `workshop/`. Rename `src/examples/` to `pages/`.
- Trim the **root README** to setup and a map. Move snapshot and release guides to `docs/`. Retire the root `examples/` stubs until they run.
- Group scaffolding, templates and generators in **`scripts/components/`** and release checks in **`scripts/release/`**. Keep `scripts/snapshots/` and the current pnpm commands.

## Try Search first

1. Update Storybook, Django and snapshot tools to find Search in its new home. Match variants by component and export name. Keep story IDs stable for bookmarks.
2. Check live Sass edits, renderer switching, both snapshot plays and imports from locally packed packages.
3. Update the scaffold and release workflow, then move the remaining components in batches.
