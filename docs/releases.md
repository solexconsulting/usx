# Releasing packages

Run `pnpm changeset` at the repository root. Select every affected package, choose the semantic version bump and describe the consumer impact. Commit the generated `.changeset/*.md` with the change.

| Changed source | Select under `@solexllc/` |
| --- | --- |
| Component Sass, browser modules or icons | `usx` |
| React renderers or exports | `usx-react` |
| Django templates, shared Python runtime, packaging or component configs | `usx-django` and `usx-contracts` |
| Contract manifest or generator output | `usx-contracts` |
| Theme, upstream fixes or charts | `usx-theme`, `usx-uswds-fixes` or `usx-viz` respectively |
| Stories only | No release |

The private `usx-django` workspace tracks the PyPI release of `solex-usx-django`. Include contracts with Django releases so the manifest records its new version. Use stable `major.minor.patch` versions. Let Changesets update versions and changelogs.

## Release workflow

1. A push to `main` with pending changesets runs the [release workflow](../.github/workflows/release.yml). It opens or updates **Version Packages**. `pnpm version-packages` applies the changesets, syncs Django's `pyproject.toml` and regenerates the manifest.
2. Review that PR before merging. With no pending changesets, CI builds the workspace, publishes missing npm versions through OIDC and creates GitHub releases. The Django job verifies the wheel in isolation and publishes missing distributions through PyPI Trusted Publishing.
3. Check the npm and Django job results separately. Once Changesets confirms there are no pending changesets, Django can proceed even if npm publishing fails. PyPI publication still requires a successful Django build and wheel test.
4. Retry interrupted releases by rerunning the workflow. Existing distributions are skipped. Restart the Storybook dev server after a release merge to refresh **Start here → Release Notes**.

## npm publishing

Configure [npm trusted publishing](https://docs.npmjs.com/trusted-publishers/) separately for each public package with owner `solexconsulting`, repository `usx` and workflow `release.yml`. For a 404 during publication, check the exact package name, its availability under the organization and its publisher settings. A successful publish of another package in the same workflow only verifies that package’s configuration.

## PyPI setup

Restrict the GitHub `pypi` environment to `main`. Configure the [Trusted Publisher](https://docs.pypi.org/trusted-publishers/adding-a-publisher/) for `solex-usx-django` with owner `solexconsulting`, repository `usx`, workflow `release.yml` and environment `pypi`. Use a [pending publisher](https://docs.pypi.org/trusted-publishers/creating-a-project-through-oidc/) before the first release.

## Verify Django locally

After installing workspace dependencies, use a Python 3.12+ virtual environment. A temporary directory keeps old distributions out of the test.

```sh
python -m pip install build twine
pnpm generate:django
work=$(mktemp -d)
python -m build --outdir "$work/dist" packages/usx-django
python -m twine check "$work"/dist/*
python -m venv "$work/venv"
"$work/venv/bin/python" -m pip install "$work"/dist/*.whl
"$work/venv/bin/python" -I packages/usx-django/tests/test_installed.py
```

The [generator](../scripts/components/generate-django.js) copies the Python runtime, templates, configs and contract JSON. Regenerate before building from the checkout. The source distribution can rebuild a wheel independently.
