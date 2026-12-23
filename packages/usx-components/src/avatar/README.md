# Avatar size

Use `size` in React and Django to apply one of the standard Avatar sizes.

| Size | Width and height |
| --- | --- |
| `sm` | 2.5 rem |
| `md` | 3 rem |
| `lg` | 4 rem |
| `xl` | 5 rem |

An avatar uses the medium size by default. Each size works with images,
initials, and icons.

```tsx
<Avatar variant="initials" value="AB" alt="Alex Brown" size="lg" />

<AvatarGroup
  avatarProps={[
    { initials: 'AB', alt: 'Alex Brown', size: 'sm' },
    { initials: 'ML', alt: 'Morgan Lee', size: 'lg' },
  ]}
/>
```

In Django, pass `size="lg"` to `{% avatar %}` or include a `size` key in an
item in `avatarProps` for `{% avatar_group %}`.
