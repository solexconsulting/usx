# Deploy the preview apps

Run from the repository root. [Compose](docker-compose.yml) uses the repository as the build context for both images.

```sh
cd deploy
cp -n .env.example .env
```

Edit [the example settings](.env.example) in your local `.env`. Keep secrets out of Git. Set `USX_DJANGO_URL` to an address the browser can reach. Match Django's allowed hosts and CORS origins to the deployment. For a proxy subpath, configure `DJANGO_FORCE_SCRIPT_NAME` and `DJANGO_STATIC_URL` separately.

From `deploy/`, build and run both services.

```sh
docker compose build
docker compose up
```

| Service | Default URL | Runtime |
| --- | --- | --- |
| `storybook` | [Catalog](http://localhost:6006) | nginx serves the static build. The [entrypoint](storybook/entrypoint.sh) writes the Django URL to `env-config.js` at startup. |
| `storybook-django` | [Health check](http://localhost:9090/health/) | [Gunicorn](storybook-django/gunicorn.conf.py) runs the renderer. |

Override host ports with `STORYBOOK_PORT` and `DJANGO_PORT`. The build tags images locally with `REGISTRY` and `TAG`. When ready to publish, run `docker compose push` from `deploy/` or append a single service name.
