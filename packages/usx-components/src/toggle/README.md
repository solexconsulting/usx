# Toggle

Toggle groups native radios for arrow-key navigation and form submission. Supply a unique `id` in Django. React generates one when omitted.

```tsx
<Toggle
  id="page-status"
  name="status"
  label="Show pages"
  hint="Choose the status to show."
  options={['Active', 'Drafts', 'Published', 'Archived']}
  defaultValue="Active"
/>
```

- `label` names the group. Use `screenReaderOnlyLabel` to visually hide it, `labelClassName` to style it or `ariaLabel` when omitting it. `hint` supplies an accessible description.
- Set `formGroup` to false inside an existing form group. Otherwise use `formGroupClassName` for the wrapper.
- The list fits its options. Set `className="width-full"` on Toggle to fill the available space or provide a width on one option, such as `{ value: "live", label: "Live version", className: "width-15" }`.
