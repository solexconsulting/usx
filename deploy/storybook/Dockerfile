# ── Storybook (React / Vite) ───────────────────────────────────────────────
# Build context: repo root  (docker build -f deploy/storybook/Dockerfile .)
FROM node:22-slim AS base

# Enable corepack so pnpm is available without a separate install step.
RUN corepack enable && corepack prepare pnpm@latest --activate

WORKDIR /app

# ── Install dependencies ───────────────────────────────────────────────────
# Every workspace manifest must be present for --frozen-lockfile to resolve.
COPY package.json pnpm-workspace.yaml pnpm-lock.yaml tsconfig.json ./
COPY packages/usx-components/package.json packages/usx-components/
COPY packages/usx-contracts/package.json packages/usx-contracts/
COPY packages/usx-django/package.json packages/usx-django/
COPY packages/usx-react/package.json            packages/usx-react/
COPY packages/usx-theme/package.json          packages/usx-theme/
COPY packages/usx/package.json             packages/usx/
COPY packages/usx-stories/package.json     packages/usx-stories/
COPY packages/usx-uswds-fixes/package.json packages/usx-uswds-fixes/
COPY packages/usx-viz/package.json         packages/usx-viz/
COPY apps/storybook/package.json           apps/storybook/

RUN pnpm install --frozen-lockfile

# ── Copy source ────────────────────────────────────────────────────────────
COPY packages/ packages/
COPY scripts/snapshots/report/ scripts/snapshots/report/
COPY scripts/snapshots/model/ scripts/snapshots/model/
COPY apps/storybook/ apps/storybook/

# ── Build static Storybook (builds tokens first) ───────────────────────────
RUN pnpm storybook:build

# ── Serve with nginx ─────────────────────────────────────────────────────
FROM nginx:alpine AS serve
COPY --from=base /app/apps/storybook/storybook-static /storybook-static

# Runtime environment — set the URL the *browser* will use to reach Django.
# Written into /storybook-static/env-config.js at container startup.
ENV USX_DJANGO_URL=http://localhost:9090

COPY deploy/storybook/nginx.conf /etc/nginx/conf.d/default.conf
COPY deploy/storybook/entrypoint.sh /entrypoint.sh
RUN chmod +x /entrypoint.sh

EXPOSE 6006
ENTRYPOINT ["/entrypoint.sh"]
