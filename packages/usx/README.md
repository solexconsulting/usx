# @solexllc/usx

USX supplies component Sass, browser modules and an icon sprite. Load the application's precompiled USWDS CSS first. Compile the USX overlay with Dart Sass and the Node package importer (`--pkg-importer=node`).

```sh
pnpm add @uswds/uswds @solexllc/usx
```

## Theming

For static styles, use `@use 'pkg:@solexllc/usx';`. For runtime themes, use `@use 'pkg:@solexllc/usx/themed';` with the [theme defaults and optional presets](../usx-theme/README.md). Include [USWDS fixes](../usx-uswds-fixes/README.md) where needed.

## JavaScript enhancement

USWDS and USX provide separate browser modules. The [component contracts](../usx-contracts/README.md#javascript-enhancements) list public specifiers in initialization order. Select a setup for each behavior.

| Setup | Action |
| --- | --- |
| Global bundles | USWDS's `uswds.min.js` handles initial USWDS markup. Import `@solexllc/usx/js/start` once for core USX behavior on document readiness. |
| Selective imports | Import the module's default export. Call `on(root)` once to initialize and attach listeners. Call `off(root)` when disposing of listeners you own. |
| Newly inserted markup | Call `init(root)` where available on the new markup. Avoid registering a second set of delegated listeners. DataTable also observes inserted tables by default. |

```js
import copy from '@solexllc/usx/js/copy-to-clipboard';

copy.on(document.body);
document.addEventListener('usx:copy-error', event => {
  console.error(event.detail.error);
});
```

CopyToClipboard reports success after the clipboard accepts the text. If the Clipboard API is unavailable, it tries the browser's copy command.

To preview unenhanced markup, use `extraAttributes={{ 'usx-data-enhanced': 'true' }}` on supported targets. See **Behavior → JavaScript Enhancement** in Storybook for examples.

BackToTop defaults to an anchor targeting `#top`. Passing `onClick` selects a button. In Django, pass `onClick=True` and attach a native listener. Search submits a GET form. Listen for `submit` to customize it.

## Optional Chat

Chat and its parts require a separate stylesheet and behavior. For themed styles, include both entries together.

```scss
@use 'pkg:@solexllc/usx/themed';
@use 'pkg:@solexllc/usx/chat/themed' as chat;
```

For static styles, use `pkg:@solexllc/usx` and `pkg:@solexllc/usx/chat`. With selective imports, initialize Popover and Chat after rendering.

```js
import popover from '@solexllc/usx/js/popover';
import chat from '@solexllc/usx/js/chat';

popover.on(document.body);
chat.on(document.body);
```

If `js/start` already handles Popover, register only Chat. The core `js` and `js/start` exports exclude Chat. See [Chat integration](../usx-components/src/chat/README.md) for navigation and events.

## Icons

Publish `@solexllc/usx/img/usx-sprite.svg` alongside the USWDS sprite under `img/`. See [React asset URLs](../usx-react/README.md#asset-urls-and-subpath-deployment) or [Django static files](../usx-django/README.md#styles-and-assets).

To add an icon, create `src/icons/<name>.svg`, add `{ name, meta }` to [the search index](src/img/usx-icons.json) and run `pnpm --filter @solexllc/usx build`. Put alternate search terms in `meta`. The [sprite builder](scripts/build-sprite.mjs) combines the SVGs. `pnpm dev` watches for changes.

## Tests

Run `pnpm --filter @solexllc/usx test` from the repository root to stage [component assets](../usx-components/README.md) and check core styles, Chat isolation and theme token coverage.
