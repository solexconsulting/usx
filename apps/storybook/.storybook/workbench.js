import { build } from 'esbuild';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

// The isolated srcdoc cannot import relative modules. Bundle the same
// enhancers used by Storybook, including their shared dependencies.
export function workbenchScripts() {
  const root = fileURLToPath(new URL('../', import.meta.url));
  const id = 'virtual:usx-workbench';
  return {
    name: 'usx-workbench',
    resolveId(source) {
      return source === id ? '\0' + id : null;
    },
    async load(source) {
      if (source !== '\0' + id) return null;
      const result = await build({
        absWorkingDir: root,
        stdin: {
          resolveDir: root,
          contents: `import '@solexllc/usx/js/start';
            import chat from '@solexllc/usx/js/chat';
            chat.on(document.body);`,
        },
        bundle: true,
        format: 'iife',
        write: false,
        metafile: true,
      });
      for (const file of Object.keys(result.metafile.inputs)) {
        if (file !== '<stdin>') this.addWatchFile(resolve(root, file));
      }
      return `export default ${JSON.stringify(result.outputFiles[0].text)};`;
    },
  };
}
