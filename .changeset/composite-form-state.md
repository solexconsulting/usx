---
"@solexllc/usx": minor
"@solexllc/usx-react": major
"@solexllc/usx-django": major
"@solexllc/usx-contracts": major
---

### Breaking changes

- In React, `checked` controls Checkbox and Switch, including checkboxes rendered by CheckboxGroup. `value` controls RadioButtons. Use `defaultChecked` or `defaultValue` for editable fields that manage their own state. Checkbox forwards additional native input props to the checkbox itself.
- Rename Accordion item `expanded` to `defaultExpanded` and RadioButtons `options[].checked` to `options[].defaultChecked`.
- In Django DataTable, replace `expandedRows` with `rowDetails.expand`.

### Other changes

- DataTable reconciles `groupBy.expand` and `rowDetails.expand` on mounted tables.
- ChatComposer accepts `defaultValue` alongside `value`. Swap exposes `inputChecked` and `inputDefaultChecked` in React and Django.
- Combobox renders its initial selection in the native select. The contracts describe how value and default props seed the enhanced pickers. Django MemorableDate renders the required month placeholder with the same attributes as React.
