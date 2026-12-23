import { workbenchScripts } from './workbench.js';
import { existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname } from "node:path";
import { NodePackageImporter } from "sass";

// Publish only the report consumed by Workshop. Other local results stay private.
const report = fileURLToPath(new URL('../../../reports/snapshot-report.json', import.meta.url));
const reportStaticDirs = existsSync(report) ? [{ from: report, to: '/reports/snapshot-report.json' }] : [];
export default {
  stories: (existingStories, { configType } = {}) => {
    const root = '../../../packages/usx-stories/src';
    const components = '../../../packages/usx-components/src';
    const extensions = '@(js|jsx|mjs|ts|tsx)';
    const dev = configType === 'DEVELOPMENT';
    const storyPath = dev ? process.env.STORYBOOK_STORY_PATH || '' : '';
    const technology = dev ? process.env.STORYBOOK_TECHNOLOGY || '' : '';
    if (storyPath && !/^[\w-]+(?:\/[\w-]+)*$/.test(storyPath)) {
      throw new Error('STORYBOOK_STORY_PATH must be a relative folder, e.g. components/footer or pages');
    }
    if (technology && !['React', 'Django', 'HTML'].includes(technology)) {
      throw new Error('STORYBOOK_TECHNOLOGY must be React, Django, or HTML');
    }
    const directories = !storyPath ? [root, components]
      : /^components(\/|$)/.test(storyPath) ? [storyPath.replace(/^components/, components)]
      : [`${root}/${storyPath}`];
    return directories.flatMap((directory) => technology ? [
      `${directory}/**/*.${technology}.stories.${extensions}`,
      `${directory}/**/!(*.React|*.Django|*.HTML).stories.${extensions}`,
    ] : [`${directory}/**/*.stories.${extensions}`]);
  },

  framework: {
    name: getAbsolutePath("@storybook/react-vite"),
    options: {}
  },

  addons: [
    '@storybook/addon-docs',
  ],

  staticDirs: [
    '../../../node_modules/@uswds/uswds/dist',
    { from: '../../../packages/usx/src/img', to: '/img' },
    '../static',
    ...reportStaticDirs,
  ],

  // base: './' makes Vite emit relative asset URLs so Storybook works
  // behind any subpath proxy without a build-time configuration.
  viteFinal: (config) => {
    config.base = './';
    // Nested Django stories use React component names to look up template tags.
    config.esbuild = { ...config.esbuild, keepNames: true };
    config.css ??= {};
    config.css.preprocessorOptions ??= {};
    config.css.preprocessorOptions.scss ??= {};
    config.css.preprocessorOptions.scss.importers = [
      {
        findFileUrl(url) {
          const themeModules = {
            'pkg:@solexllc/usx-theme/variables': '../../../packages/usx-theme/src/_variables.scss',
            'pkg:@solexllc/usx-theme/hooks': '../../../packages/usx-theme/dist/_hooks.scss',
          };
          return themeModules[url] ? new URL(themeModules[url], import.meta.url) : null;
        },
      },
      new NodePackageImporter(fileURLToPath(new URL('../', import.meta.url))),
    ];

    // Vite discovers a Sass file's dependencies (for HMR/cache invalidation)
    // from the compiler's sourcemap. Files reached only through the custom
    // NodePackageImporter (e.g. `pkg:@solexllc/usx-theme/variables`) are not
    // otherwise tracked, so edits to _variables.scss etc. never invalidated
    // the cached CSS for anything that imports it that way — changes were
    // silently ignored until a full dev-server restart. Enabling sourcemaps
    // lets Vite see and watch those transitive dependencies.
    config.css.devSourcemap = true;

    // Native fs events are unreliable for this workspace's mount (edits to
    // sibling packages/* source were silently missed by Vite's watcher,
    // requiring a full dev server restart to pick up SCSS/JS changes) —
    // fall back to polling so file watching actually fires.
    config.server ??= {};
    config.server.watch ??= {};
    config.server.watch.usePolling = true;
    config.server.watch.interval = 300;
    config.server.watch.ignored = [config.server.watch.ignored ?? [], '**/storybook-static/**'].flat();

    // Sass's pkg: importer hides some dependencies from Vite. Watch source
    // partials and generated Sass directly, but leave JS and runtime CSS to HMR.
    config.plugins ??= [];
    config.plugins.push(workbenchScripts());
    config.plugins.push({
      name: 'usx-sass-watch-reload',
      configureServer(server) {
        const watchDirs = [
          '../../../packages/usx-theme/src',
          '../../../packages/usx-theme/dist',
          '../../../packages/usx/src',
          '../../../packages/usx-uswds-fixes/src',
          '../../../packages/usx-react/src',
          '../../../packages/usx-viz/src',
        ].map((p) => fileURLToPath(new URL(p, import.meta.url)));
        for (const dir of watchDirs) server.watcher.add(dir);

        // Drop only the cached style transforms. Invalidating the whole module
        // graph re-transforms every dependency (including the USWDS bundle) on
        // each save, which stalls the server in this workspace.
        const invalidateStyleModules = () => {
          for (const mod of server.moduleGraph.idToModuleMap.values()) {
            if (mod.id && /\.(scss|sass|css)(\?|$)/.test(mod.id)) {
              server.moduleGraph.invalidateModule(mod);
            }
          }
        };

        let debounceTimer = null;
        const onStyleChange = (event, file) => {
          if (!['add', 'change', 'unlink'].includes(event)) return;
          if (!/\.(scss|sass)$/.test(file)) return;
          if (!watchDirs.some((dir) => file.startsWith(`${dir}/`))) return;
          clearTimeout(debounceTimer);
          debounceTimer = setTimeout(() => {
            invalidateStyleModules();
            server.config.logger.info(`[usx-sass-watch-reload] ${file} changed, reloading preview...`, { timestamp: true });
            server.ws.send({ type: 'full-reload', path: '*' });
          }, 400);
        };
        server.watcher.on('all', onStyleChange);
        server.httpServer?.once('close', () => {
          clearTimeout(debounceTimer);
          server.watcher.off('all', onStyleChange);
        });
      },
    });

    return config;
  },

  previewHead: (head) => `
    ${head}
    <script>window.usxBaseUrl = window.location.pathname.substring(0, window.location.pathname.lastIndexOf('/') + 1);</script>
    <script>fetch('./env-config.js').then(r=>r.ok&&r.text()).then(t=>t&&new Function(t)()).catch(()=>{})</script>
    <script src="./js/uswds-init.min.js"></script>
    <script src="./js/uswds.min.js" defer></script>
    <script>
      console.log('USX Storybook: USWDS JS initialized');
      const exampleEventTrigger = (tada=null) => {
        if (tada) {
          console.log('Event triggered with context:', tada);
          // Use alert to imply functionality since we don't have a real data source in Storybook
          alert("Event triggered with context: " + tada);
        } else {
          console.log('Event triggered with no context');
          alert("Event triggered with no context");
        }
      };

      window.exampleEventTrigger = exampleEventTrigger;
    </script>
  `
};

function getAbsolutePath(value) {
  return dirname(fileURLToPath(import.meta.resolve(`${value}/package.json`)));
}
