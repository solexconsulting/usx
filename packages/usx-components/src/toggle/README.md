# Toggle

Toggle renders a segmented group of native radio inputs. Each option keeps its
own label, and the browser handles arrow-key navigation and form submission.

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

Pass `label` as text or a content slot. It supplies the accessible name of the
group. Set `screenReaderOnlyLabel` in React or `screenReaderOnlyLabel=True` in
Django to hide the label visually. Use `labelClassName` to style the label and
`hint` to add the group's accessible description. Existing uses of `ariaLabel`
continue to name the group when `label` is omitted.

Toggle wraps the label, hint, and options in a form group. Use
`formGroupClassName` to style that wrapper. Set `formGroup={false}` in React
or `formGroup=False` in Django when placing Toggle in an existing form group.

The list starts below the label and hint and fits the options by default.
Use `className="width-full"` to fill the available width or a fixed-width utility
such as `width-mobile`. Set `className` on an option object to size that option.
For example, `{ value: "live", label: "Live version", className: "width-15" }`
applies the width to the list item, and the button fills it.
