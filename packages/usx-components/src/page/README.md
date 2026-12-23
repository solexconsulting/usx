# Page

`subtitle` and `description` are optional slots in the summary. Both default to a `<p>` for plain text and inline markup. Set `subtitleAs` or `descriptionAs` to `"div"` for block content. Both wrappers keep the summary width and the existing subtitle and description styles.

## React

```tsx
<Page
  title="Program guidance"
  subtitle="Guidance for readers"
  descriptionAs="div"
  description={<>Belongs to <a href="/site/deep-1">Site / Deep 1</a>.</>}
/>
```

## Django

```django
{% load usx_components %}
{% fragment as summary_description %}Belongs to <a href="/site/deep-1">Site / Deep 1</a>.{% endfragment %}
{% page title="Program guidance" subtitle="Guidance for readers" description=summary_description descriptionAs="div" %}
{% endpage %}
```

Use the same fragment syntax for a rich subtitle. Variables inside the fragment are escaped during template rendering.
