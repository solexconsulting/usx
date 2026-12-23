# @solexllc/usx-contracts

Machine-readable contracts for USX components. The manifest describes component
props, versions, and React and Django renderer bindings so consuming applications
can discover and use the library through a single contract interface.

## Usage

Install the package:

```sh
pnpm add @solexllc/usx-contracts
```

Import the manifest in JavaScript:

```js
import { componentContracts } from '@solexllc/usx-contracts';

const button = componentContracts.components.button;
const { kind, version, props, required, enhancements, renderers } = button;
```

The same manifest is available as plain JSON through the package export
`@solexllc/usx-contracts/contracts.json`, backed by
`dist/component-contracts.json`. The Python distribution, `solex-usx-django`,
bundles the same manifest.

The contracts package supplies metadata. Install the renderer package and USX
styles needed by your application separately.

## Manifest structure

| Field | Description |
| --- | --- |
| `library` | Library identifier: `usx`. |
| `schemaVersion` | Version of the manifest format. |
| `packages` | Registry (`npm` or `pypi`) and exact release version of each tested package, including USWDS and the USX theme. |
| `components` | Component contracts keyed by component name. |

Each component contract contains:

| Field | Description |
| --- | --- |
| `component` | Component name, matching its key in `components`. |
| `version` | Version of this component's contract. |
| `kind` | `component` or `subcomponent`. |
| `parents` | Parent component names; present on subcomponents. |
| `subcomponents` | Child subcomponent names; present on parents. |
| `enhancements` | Optional ordered array of direct JavaScript module specifiers. |
| `required` | Unconditional prop names for standalone use. |
| `props` | Prop definitions, including types, descriptions, and optional defaults or nested shapes. |
| `renderers` | Bindings to the React and Django implementations. |
| `examples.default` | Optional sample props from the component's source metadata. |

### JavaScript enhancements

`enhancements?: string[]` lists public module specifiers in initialization order.
The three states have different meanings.

| Value | Meaning |
| --- | --- |
| Absent | Unknown or unspecified, including older releases. |
| `[]` | No direct enhancement. |
| Nonempty array | Load the listed modules for the component's behavior. |

These are representative values from `components`.

| Component | `enhancements` |
| --- | --- |
| `alert` | `[]` |
| `combobox` | `["@uswds/uswds/js/usa-combo-box"]` |
| `popover` | `["@solexllc/usx/js/popover"]` |
| `file-input` | `["@uswds/uswds/js/usa-file-input", "@solexllc/usx/js/file-input"]` |

Include internal behavior for any supported variant or renderer. For example,
Card can create a Carousel from multiple images. FileInput uses USWDS first.
The additional USX module manages server-rendered file lists and skips inputs
managed by React. Hosts that know their configuration may narrow the list.
Exclude private helpers and dependencies the module initializes itself, such
as Swap inside ThemePicker. Include a separate module when it must be activated
independently, as with Combobox listeners for TimePicker.

Resolve independently declared children from the content actually rendered.
For example, CardGroup references Card through `cardProps`. Include each rendered
Card's enhancements, plus components supplied in slots. The list of possible
subcomponents alone does not describe a page. Some parts need their parent's
markup, such as AccordionItem inside a USWDS accordion.

For a browser bundle, generate literal imports from the release manifest or
use a loader map. This example assumes the host owns listener setup and the
markup is mounted. It preserves the order of the listed pairs.

```js
import { componentContracts } from '@solexllc/usx-contracts';

const loaders = {
  '@uswds/uswds/js/usa-file-input': () => import('@uswds/uswds/js/usa-file-input'),
  '@solexllc/usx/js/file-input': () => import('@solexllc/usx/js/file-input'),
};

const names = ['alert', 'file-input', 'file-input'];
const modules = new Set();
for (const name of names) {
  const specs = componentContracts.components[name].enhancements;
  if (specs === undefined) throw new Error(`Unknown enhancements for ${name}`);
  for (const spec of specs) modules.add(spec);
}
const behaviors = [];
for (const spec of modules) {
  const { default: behavior } = await loaders[spec]();
  behavior.on(document.body);
  behaviors.push(behavior);
}

function afterInsert(container) {
  for (const behavior of behaviors) behavior.init?.(container);
}

function dispose() {
  for (const behavior of behaviors.toReversed()) behavior.off(document.body);
}
```

Deduplicate by specifier and respect every component's order when merging
lists. Call `on(root)` once per behavior to initialize and attach listeners.
If a global bundle already owns that behavior, use only `init(root)` where
available on newly inserted, unenhanced markup. Avoid reprocessing existing
markup. Use `off(root)` for listeners your host owns. The USX startup bundle
excludes Chat. Loading contracts never starts a behavior.

### Document identifiers

A string prop can declare `documentId?: "definition" | "reference"` at any
depth. Resolve `component` references and overrides before examining a shape.

```json
{
  "id": { "type": "string", "documentId": "definition", "description": "ID of the label element" },
  "htmlFor": { "type": "string", "documentId": "reference", "description": "ID of the form element this label is associated with" }
}
```

- A definition establishes an element ID or supplies a base for derived IDs.
  AccordionItem uses its base for both `-heading` and `-content`. Popover's
  `id` identifies its panel, `panelHeadingId` identifies its optional heading,
  and `menuItems[].id` identifies a nested details panel. The same item shape
  applies recursively. Modal's `id` also seeds heading and description IDs.
- A reference points to an existing element, as with `ariaLabelledby`,
  `htmlFor` or Skipnav's `target`. Keep the target's syntax when remapping.
- An unannotated value carries no document ID assertion. Group names, Chat
  message IDs and row keys retain their application meaning. Generic URLs and
  arbitrary HTML or attribute bags may also contain references.

When duplicating content, consumers decide which definitions to regenerate,
check derived IDs for collisions and remap references within the copy. Preserve
external references. A parent may supply a shared prefix for several children.
Neither the annotation nor a renderer fallback guarantees uniqueness.

### Required props and migration

`required` gives unconditional inputs for meaningful standalone rendering.
It describes component props independently of a form control's boolean
`props.required`. Prop descriptions cover conditional inputs and renderer
differences. A null default does not satisfy a required string or number.
A parent may satisfy a child's requirement. TypeScript callers
must also satisfy the selected renderer's prop types.

Before validating stored content against this release, check the following.

- Combobox needs `id`. Both Combobox and TimePicker need a matching
  `<label for="…">` before initialization. Set `label` or supply that element
  externally. USWDS looks it up even if an ARIA name exists and assigns it
  an ID based on the field ID. Account for that when referencing the label.
- Supply `datetime` for CalendarDate, `max` for CharacterCount, `id` for
  standalone Checkbox and Switch, `checkboxProps` for CheckboxGroup, and
  `languages` for LanguageSelector. The menu variant needs a submenu ID.
  CheckboxGroup can receive individual names and derives missing checkbox IDs
  from its ID or name. Accordion similarly supplies omitted item IDs.
- Standalone Chat parts need their own data. Check ChatWindow's `id`,
  ChatMessage's `message`, ChatDirectoryItem's `title`, ChatAttachment's
  `name`, ChatContext's `label` and `title`, and ChatMessageActions'
  `messageId` and `senderName`. Supply ID prefixes for menus.
- DateRangePicker can use external labels for its two fields. Pagination
  needs `stepOptionsId` when the selector is displayed. Table accepts React
  children or generated rows from `columns` and `data`. Generated tables
  have a fallback caption. Supply a descriptive caption for sorting.

The optional fields extend manifest format 2. Component versions advance with
the metadata. Older clients that ignore optional fields can still read the
format. Consumers enforcing `required` or a closed schema should review these
changes before upgrading. No renderer or lifecycle changes are needed.

### Props and examples

Prop types include `string`, `number`, `boolean`, `select`, `array`, `object`,
`function`, and `slot`. A type can also be an array describing a union. Definitions
can include `options`, `items`, and `properties` for selectable values and nested
shapes. These definitions use the USX contract vocabulary.

A prop's `component` field references another entry in the same manifest. Resolve
that entry's props, exclude names listed in `omit`, and apply the referencing
node's `properties` as overrides or additions. On an array prop, the reference
describes each item's shape. References are kept by name; consumers should account
for cycles when traversing them.

Subcomponent relationships are separate from prop references. For example,
`AccordionItem` is a subcomponent of `Accordion`, while `Tag` remains a reusable
component even when `TagGroup` references it. `Label` remains a component when
used inside other controls. Every contract has a `kind`; `parents` and
`subcomponents` appear only where those relationships exist.
Pagination's Navigation, Step Options, and Summary each have their own
subcomponent contract and renderer binding.
`parents` names the components that compose a subcomponent, rather than every
DOM ancestor. Rendering a part separately for a story or host integration does
not change its contract kind.
Only parts with their own component contract appear in these lists; internal
renderer pieces are implementation details.

`examples.default` contains sample content from the source `config.default`.
Declared prop defaults are recorded at `props[name].default`. Renderer behavior
can differ when props are omitted; supply explicit values where reproducible
rendering matters.

### Renderer metadata

`renderers.react` identifies the npm `package` and named `export` for a component.
For example, the `sidenav` component's export is `SideNav`.
An optional `subpath` identifies a package export other than the root. Chat and
its parts use `"subpath": "./chat"`, so import their named exports from
`@solexllc/usx-react/chat`. The `package` field still identifies the installable
package and its release identity.

`renderers.django` identifies the Python `package`, `module`, rendering `function`,
`component` argument, `template`, and template `tag`. These bindings describe the
implementation entry points; the manifest does not load or execute them.

Individual props can describe renderer differences through their own `renderers`
field. For example, the icon's inline style prop accepts different types:

```json
{
  "type": ["string", "object"],
  "description": "Inline styles for an icon.",
  "renderers": {
    "react": { "type": "object" },
    "django": { "type": "string" }
  }
}
```

A renderer annotation with `supported: false` means that implementation does not
consume the prop. Consuming applications use this metadata to determine their
editing, validation, and rendering behavior.

## Versioning

Manifest format versions (`schemaVersion`), individual component contract
versions (`components[name].version`), and package release versions (`packages`)
are independent identifiers.

The `packages` versions record tested compatibility. They do not impose
installation constraints or imply that other versions are incompatible. For
reproduction, pin the npm and PyPI versions from the saved manifest, and keep
your application lockfiles for transitive dependencies. A historical manifest
missing an entry gives no version information for that dependency.

Each manifest describes a snapshot of the library. Applications that persist
content should retain its component contract versions and the complete manifest
snapshot or corresponding package releases. Resolve cross-component references
within that snapshot.

Historical contracts describe the implementations from their associated releases;
they do not guarantee compatibility with newer renderer packages. Consuming
applications manage historical package resolution and content migrations.

## Development

Component contracts are authored in each component's `config.json` under
`packages/usx-components/src/`. Package identities and renderer bindings are
added during generation. Do not edit generated manifest files by hand.
Config authors omit `kind` for reusable components. A true subcomponent declares
`"kind": "subcomponent"` and a nonempty `parents` array; generation derives each
parent's `subcomponents` list from those declarations.

Declare direct enhancements once in the component config. Review the scaffold's
empty array when adding behavior. Use public package exports, including any
required companion module, in initialization order. Do not infer behavior
from similarly named files, CSS classes or story decorators.

Use a frozen pnpm install for release builds. Generation reads the installed
USWDS version selected by the lockfile, the workspace package manifests
(including the theme), and Django project metadata. Run these commands from
the repository root:

```sh
pnpm generate:contracts
pnpm --filter @solexllc/usx-contracts build
pnpm validate:configs
pnpm test:contracts
```

`generate:contracts` writes `src/contracts.js`. The package build regenerates that
file and writes `dist/component-contracts.json`; the JSON build output is
gitignored. Regenerate after component metadata or package versions change.

`validate:configs` checks component metadata and generated-manifest freshness.
`test:contracts` checks renderer bindings, example/default separation, and prop
metadata. `pnpm generate:django` embeds the manifest in the Python package.
