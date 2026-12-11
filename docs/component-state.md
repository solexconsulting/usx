# Component state

## Native form controls

In React, pair `value` or `checked` with `onChange` to control a native field.
Use `defaultValue` or `defaultChecked` to set its starting state and let the
browser handle edits. In Django, these props set the initial HTML state.
Explicit values take precedence over their defaults, including `""` and `false`.

## Widgets managed by USWDS

Combobox, DatePicker, DateRangePicker, and TimePicker use value and default
props to seed the widget at initialization. USWDS manages subsequent edits.
For DateRangePicker, `startDate` and `endDate` override their respective
defaults independently.

Accordion uses `defaultExpanded` to seed a panel. USWDS handles user toggles.
For a mounted accordion, use `show(button)` and `hide(button)` from
`@uswds/uswds/js/usa-accordion` to open and close a panel programmatically.

## Components driven by host state

DataTable and Pagination emit DOM events so the host can supply updated props.
[DataTable guide](../packages/usx-react/src/components/data-table/README.md) ·
[Pagination guide](../packages/usx-react/src/components/pagination/README.md)

Chat takes `view`, `activeConversationId`, and `activeThreadId` to render
host-selected content. ChatWindow takes `view` and `conversationId` to render
the window. [Chat guide](../packages/usx-react/src/components/chat/README.md)

See the [component contracts](../packages/usx-contracts/README.md) for individual
props, defaults, and renderer support.
