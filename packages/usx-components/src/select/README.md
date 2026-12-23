# Select

The first option is empty and reads “Select an option” by default. Use a string for custom placeholder text or `true` for the default. With `required`, the placeholder is disabled and hidden in the open menu. Native validation waits for a real choice.

For a filter with a valid initial choice, omit the placeholder with `placeholder={false}` in React or `placeholder=False` in Django.

```tsx
<Select
  id="space-filter"
  label="Filter spaces"
  placeholder={false}
  options={[
    { value: 'all', label: 'All spaces' },
    { value: 'personal', label: 'Personal' },
    { value: 'shared', label: 'Shared' },
  ]}
  defaultValue="all"
/>
```

Without a placeholder or [initial value](../../../../docs/component-state.md#native-form-controls), a single select starts on its first option. Use nonempty option values when the filter must always report a choice. See [HTML constraint validation](https://html.spec.whatwg.org/multipage/form-elements.html#the-select-element).
