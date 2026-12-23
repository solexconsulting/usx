# Storybook

Open **Components**, choose a group, then pick a component and variant. For example, try **Navigation → Search → Icon Only**. Switch between React and Django in the toolbar. A missing renderer is disabled. Open **HTML** under a component to compare saved markup and run browser checks.

Keep component stories in `packages/usx-components/src/<name>/stories/`. Use `Components/<group>/<component>` in every renderer, with `/HTML` for snapshots. Choose one group by purpose. The badges identify USWDS, USWDS-Inspired and USX components.

| Group | Examples |
| --- | --- |
| Actions & Interaction | Button, Accordion, Modal |
| Data & Content | Card, DataTable, List |
| Feedback & Status | Alert, Spinner, Tooltip |
| Forms | Checkbox, Input, Select |
| Layout & Page Structure | Header, Layout, Page |
| Navigation | Breadcrumb, Search, Tabs |

React and Django share the same title and export names. Keep each file's explicit `id` stable when changing navigation so bookmarks continue to work. Put play functions on the HTML stories.

## Shared stories

Under `packages/usx-stories/src/` you’ll find these sections.

- **Start here** uses `guides/` for setup and release notes.
- **Foundations** uses `foundations/` for theme setup, tokens, icons and CSS utilities.
- **Design guidance** uses `design-guidance/` for page anatomy, research and case studies.
- **Patterns** uses `patterns/` for reusable compositions and their states. **Pages** uses `pages/` for full examples. Keep loading, empty and error states in **Patterns**.
- **Charts** uses `visualizations/` for the guide and catalog.
- **Behavior** uses `behavior/` for JavaScript enhancement, controlled form inputs and unenhanced demos. Switch renderers in the toolbar. The controlled inputs example links to both validation examples under **Patterns → Form Controls**.
- **Workshop** uses `workshop/` for the Django workbench, snapshot reports and Theme Playground.

For a standalone guide, give the story the same name as the last part of its title and omit `autodocs`. Storybook will show one page in the sidebar.

New search, application-table, and workflow stories use deterministic local data.
Search and filters work locally; table exports download JSON; deletion and
workflow submission only update in-memory state. Reloading resets the examples.
Workflow validation, review/edit, success, and submission-error states share the
same compositions as the normal workflow. Error recovery is simulated, not a
backend integration.

## Shared Layout Settings

The preview loads unchanged, precompiled USWDS CSS, followed by the USX overlay.
USX does not configure or compile USWDS Sass. Shared USX container styles apply
the layout maximum and responsive gutter tokens. USX-owned responsive rules use
the layout and tablet breakpoint settings; upstream `desktop:*` and `tablet:*`
utilities retain their original meanings. Content widths remain separate from
viewport breakpoints.

Header's drawer structure is provided by USWDS. Its USX appearance overrides
use `at-media('uswds-header')` / `$uswds-header-breakpoint`, a
compatibility reference to the upstream 64em transition, not a vendor setting.
Changing the USX layout breakpoint does not move the vendor navigation transition.

[.storybook/main.js](.storybook/main.js) resolves theme hooks and variables to
one canonical module, avoiding independent copies through pnpm symlinks. For
project-wide overrides, configure `pkg:@solexllc/usx-theme/hooks` through Vite's
SCSS `additionalData`, before any stylesheet loads. The React themed stylesheet
entry initializes hooks before component styles; the preview needs no separate
hooks import. Story image sources use illustrative media queries independent of
the layout breakpoints.

Run `pnpm --filter @solexllc/storybook test` to check default, narrower, and wider
USX configurations, unchanged vendor utility and navigation breakpoints, and the
absence of vendor Sass compilation. Runtime gutter changes still require matching
compile-time lengths for Layout's expansion queries.

## Running the Django-rendered stories

Django stories require the companion Django app to be running — see
[../storybook-django/README.md](../storybook-django/README.md) for setup.

Storybook resolves the Django server URL from `window.USX_DJANGO_URL` (set via
`env-config.js` at container/deploy time) or falls back to
`http://<current-hostname>:9090`. React and HTML stories work without the
Django server running.

## Run

From the repository root:

- `pnpm dev` — starts the `tokens` watcher and this app's Storybook dev server
  on port 6006; Sass under `packages/*/src` recompiles and reloads live
- `pnpm storybook:build` — static build into `storybook-static/`

The app stages component assets and builds the theme before starting. Use the root `pnpm dev` to watch component Sass and enhancer edits.

### Focused Development

Limit the development story index to a folder, a technology, or both:

```bash
STORYBOOK_STORY_PATH=components/footer pnpm dev
STORYBOOK_TECHNOLOGY=React pnpm dev
STORYBOOK_STORY_PATH=components/footer STORYBOOK_TECHNOLOGY=React pnpm dev
STORYBOOK_STORY_PATH=pages pnpm dev
```

`STORYBOOK_STORY_PATH=components/footer` loads the Footer folder in `usx-components/src`. Other paths are relative to `packages/usx-stories/src`.
`STORYBOOK_TECHNOLOGY` accepts `React`, `Django`, or `HTML`; stories without a
technology suffix (such as examples and documentation) remain included within
the selected folder. Imported dependencies can still load across technologies.
Restart the dev server after changing these environment variables. Without them,
all stories are indexed. Production builds always include the full catalog.

JS and story edits use Vite's normal HMR. The custom full-reload fallback is
limited to package Sass files, including theme source variables and generated
hooks. Runtime theme CSS uses normal CSS HMR, and the theme builder only writes
outputs whose contents changed. Filesystem polling remains enabled for this
workspace's mount.

Run the development-config regression checks with:

```bash
node --test apps/storybook/.storybook/main.test.mjs
```

## Login example provider buttons

The login pattern uses USX components and SOLEX branding. Account, recovery, and
provider actions only announce a demo status; they do not send credentials or
start OAuth. A consuming application must supply its own authentication handlers.

Provider options are plain USX `Button` placeholders using different color variants,
not branded authentication controls. Production integrations must follow the
respective provider's current branding requirements.
