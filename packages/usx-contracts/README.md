# @solexllc/usx-contracts

Install `@solexllc/usx-contracts` with `pnpm add @solexllc/usx-contracts`. The manifest supplies metadata for renderers, editors and build tools. Install [React](../usx-react/README.md) or [Django](../usx-django/README.md) and [browser assets](../usx/README.md) separately.

```js
import { componentContracts } from '@solexllc/usx-contracts';

const button = componentContracts.components.button;
const { aliases, kind, version, props, required, enhancements, renderers } = button;
```

For plain JSON, use `@solexllc/usx-contracts/contracts.json`. In Python, use `usx_django.get_contracts()`.

## Design guidance

Import recommendations separately in an editor or component picker. The same keys identify components in both manifests.

```js
import guidance from '@solexllc/usx-contracts/guidance';

const { overview, whenToUse, alternatives, do: practices, dont: mistakes } = guidance.combobox;
const choices = alternatives.map(({ component, when }) => ({
  component,
  when,
  summary: guidance[component].overview,
}));
```

- `@solexllc/usx-contracts/guidance.json` contains the same lookup, including subcomponents. Each entry may also supply `content`, `accessibility`, `responsive`, `related` component keys and `references`. See the [entry schema](../usx-components/guidance.schema.json), also exported as `./guidance.schema.json`.
- `@solexllc/usx-contracts/design-guidance.json` includes shared topics with a title, introduction (`intro`), named sections and optional references. Its `comparisons` maps tasks to component keys. Read each component’s `whenToUse` for the comparison text.

These are editorial recommendations. Use the contract manifest for validation and renderer requirements. Guidance may change independently of component versions. Pin the contracts package version to reproduce a particular edition. Older releases may lack these exports.

## Manifest structure

The root contains `library` (`usx`), `schemaVersion`, `packages` and `components`. Look up a component by name, then use these fields.

| Field | Meaning |
| --- | --- |
| `component`, `version` | Lookup key and individual contract version |
| `aliases` | Alternative names for search, such as `dialog` for `modal` and `typeahead` for `combobox`. Older manifests may omit this array. Use `component` for references and rendering. |
| `kind` | `component` or `subcomponent` |
| `parents`, `subcomponents` | Optional lists of named composition relationships |
| `enhancements` | Optional direct browser modules in initialization order |
| `required` | Unconditional prop names for standalone use |
| `props` | Types, descriptions, defaults and nested shapes |
| `renderers` | React and Django entry points |
| `examples.default` | Optional sample content from `config.default` |

### JavaScript enhancements

`enhancements?: string[]` lists public module specifiers in initialization order.
An absent field means unknown, including older releases. An empty list means no direct enhancement.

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

Deduplicate by specifier while respecting each list's order. Follow the [lifecycle guide](../usx/README.md#javascript-enhancement) when global bundles already own listeners or when inserting new markup.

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

`type` accepts `string`, `number`, `boolean`, `select`, `array`, `object`, `function`, `slot` or a union expressed as an array of types. Use `options` for choices, `items` for array elements and `properties` for object fields. Only `props[name].default` declares a prop default. Keep `examples.default` separate.

For a prop with `component`, resolve the named entry in the same snapshot, remove `omit` fields and merge local `properties` as overrides or additions. Array references describe each item. Guard against cycles.

A prop reference describes a shape. `kind` describes component ownership. Tag stays reusable when TagGroup references it. AccordionItem stays a subcomponent of Accordion when rendered separately. `parents` identifies the composing components, excluding incidental DOM ancestors.

### Renderer metadata

- `renderers.react` supplies the npm `package`, optional `subpath` and named `export`. For example, `sidenav` exports `SideNav`. Chat's `./chat` subpath resolves to `@solexllc/usx-react/chat`.
- `renderers.django` supplies the Python `package`, `module`, rendering `function`, `component` argument, `template` and `tag`.
- A prop's `renderers` field can narrow its type or declare `supported: false`. For example, Icon's `style` is an object in React and a string in Django.

## Versioning

Track `schemaVersion`, individual component versions and package releases independently. Each `packages` entry records a registry (`npm` or `pypi`) and the exact version tested with that release, including USWDS and the USX theme. These versions describe compatibility without imposing installation constraints.

Keep the complete manifest with saved content. To reproduce it, pin those releases and retain lockfiles for transitive dependencies. A missing historical entry gives no version information. Check renderer compatibility before migrating content.

## Development

Edit each component's [source config](../usx-components/README.md#edit-and-verify). Omit `kind` for reusable components. Declare `"kind": "subcomponent"` and nonempty `parents` for parts. Generation derives the reverse links and renderer bindings. Fill the scaffold’s `aliases` array with common alternative names and abbreviations. Review the scaffold's empty enhancement list whenever adding behavior.

Use a frozen pnpm install. The generator reads installed USWDS metadata, workspace package versions and Django project metadata. Run `pnpm --filter @solexllc/usx-contracts build` to regenerate `src/contracts.js` and emit `dist/component-contracts.json` and the guidance exports. Run `pnpm generate:django` to embed the same manifest in Python.
