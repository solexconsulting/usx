# Avatar size

Set `size` on Avatar or on each entry in AvatarGroup’s `avatarProps`. Images, initials and icons default to `md`.

| Size | Width and height |
| --- | --- |
| `sm` | 2.5 rem |
| `md` | 3 rem |
| `lg` | 4 rem |
| `xl` | 5 rem |

```tsx
<AvatarGroup
  avatarProps={[
    { variant: 'initials', value: 'AB', alt: 'Alex Brown', size: 'sm' },
    { variant: 'initials', value: 'ML', alt: 'Morgan Lee', size: 'lg' },
  ]}
/>
```

In Django, pass `size="lg"` to `{% avatar %}` or include a `size` key in an
item in `avatarProps` for `{% avatar_group %}`.
