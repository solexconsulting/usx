# USX Django

`solex-usx-django` supplies templates, block tags, Python rendering and the component manifest for Python 3.12+ and Django 5.2 through 6.x. It runs without Node.js or a repository checkout.

## Installation

```sh
python -m pip install solex-usx-django
```

Add `"usx_django"` to `INSTALLED_APPS` and enable `"APP_DIRS": True` in the `DjangoTemplates` backend. The app discovers its templates automatically. The legacy `{% load components %}` still works.

## Template tags

```django
{% load usx_components %}
{% label
  htmlFor="email"
  required=True
%}Email address{% endlabel %}
```

Use underscores in tag names, such as `form_group`. Close every component tag. Multiline tags are supported. Pass a dictionary with `props=my_dict`, override entries with explicit keywords and use `as variable` to capture output.

Clickable's part tags default to `span`. Use `as` to choose another element.

```django
{% load usx_components %}
{% clickable href="/services" %}
  {% clickable_bg_color_change %}Featured{% endclickable_bg_color_change %}
  {% clickable_link as="strong" colorChange=True %}Explore services{% endclickable_link %}
  {% clickable_color_change as="em" %}Today{% endclickable_color_change %}
{% endclickable %}
```

Accordion derives omitted item IDs from the parent ID and index. For standalone `accordion_item` tags, supply unique IDs and an enclosing `usa-accordion` element.

## Python API

```python
from usx_django import get_contracts, render_component

html = render_component("label", {"htmlFor": "email", "children": "Email address"})
label_contract = get_contracts()["components"]["label"]
```

Both entry paths apply prop defaults. `render_component` rejects unknown props. Block tags skip that check. The bundled [contracts](../usx-contracts/README.md) describe required inputs, document IDs and tested package versions. For example, `get_contracts()["components"]["file-input"]["enhancements"]` lists USWDS before the USX managed-file behavior.

### Page heading slots

Use inline content for Page's required `title` and optional `eyebrow`. Build trusted markup with `format_html` to escape interpolated text.

```python
from django.utils.html import format_html
from usx_django import render_component

html = render_component("page", {
    "title": format_html("<em>{}</em>", "Services & support"),
})
```

In templates, use variables for untrusted text and [fragments](../usx-components/src/page/README.md) for rich slots. Quoted template literals are trusted. Never mark unsanitized input safe or pass it into executable handlers.

## Styles and assets

Serve USWDS and [USX styles, sprites and JavaScript](../usx/README.md) separately. Django uses `STATIC_URL` for assets independently of `FORCE_SCRIPT_NAME`. Asset-aware components accept a `staticBaseUrl` override.

```python
STATIC_URL = "/application-root/static/usx/"
STATICFILES_DIRS = [
    BASE_DIR / "node_modules/@uswds/uswds/dist",
    ("img", BASE_DIR / "node_modules/@solexllc/usx/src/img"),
]
```

For this layout, run `collectstatic` and serve `STATIC_ROOT` at `STATIC_URL`. Preserve the `css/`, `fonts/` and `img/` directories. Serve SVG sprites from the application's origin.

See [form state](../../docs/component-state.md), [DataTable events](../usx-components/src/data-table/README.md) and [optional Chat assets](../usx/README.md#optional-chat) for browser integration.

## Building and publishing

Use the [release guide](../../docs/releases.md) for package selection, PyPI setup and local wheel verification. Edit [shared component sources](../usx-components/README.md) and regenerate the package before building.
