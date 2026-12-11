# Select

By default, Select renders an empty first option labeled “Select an option.” Pass a string as `placeholder` to change that label. Passing `true` uses the default label.

For a filter with a real default, pass `placeholder={false}` in React or `placeholder=False` in Django. The menu contains exactly the supplied options.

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

`value` takes precedence over `defaultValue`. If neither is supplied and there is no placeholder, a standard single select starts on its first option. The native `change` event reports the chosen option's value. Give each option a nonempty value if the filter should never report an empty string.

In React, pair `value` with `onChange` to control the select. Use `defaultValue` to set the starting selection of an uncontrolled select. In Django, either prop sets the initial selection in the rendered markup.

With `required` and a placeholder, the empty option is disabled and hidden from the open menu. It is initially selected when no value is supplied, so native form validation waits for a real choice. With the placeholder omitted, the browser can start with a valid nonempty choice already selected. [HTML constraint validation](https://html.spec.whatwg.org/multipage/form-elements.html#the-select-element)
