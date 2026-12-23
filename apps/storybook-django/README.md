# Django preview server

Use Python 3.12+ to install the [requirements](requirements.txt). The default virtual environment also supplies the interpreter for [renderer parity](../../docs/snapshots.md).

```sh
cd apps/storybook-django
python3 -m venv venv
source venv/bin/activate
python -m pip install -r requirements.txt
python manage.py runserver 0.0.0.0:9090
```

Storybook connects to `http://<current-hostname>:9090`. Set `window.USX_DJANGO_URL` for another address. [Container deployments](../../deploy/README.md) set it via `env-config.js`.

Paired stories share React `storyDefs`. The preview and **Show code** use the same Django template and current controls. Use **Workshop → Django Workbench** to try props, nested components or multiline template tags in isolation.

Edit templates in [component source](../../packages/usx-components/README.md). For application use, install [USX Django](../../packages/usx-django/README.md).
