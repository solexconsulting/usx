import fs from 'node:fs';
import path from 'node:path';

const source = path.resolve(import.meta.dirname, '../../usx-components/src');
const output = path.resolve(import.meta.dirname, '../src/generated');
fs.mkdirSync(output, { recursive: true });

// Keep the flat layout used by Sass partials and browser module imports.
// Only write changed files so Vite sees a single edit per changed asset.
function stage() {
  const assets = new Map([['enhancement.mjs', path.resolve(import.meta.dirname, '../src/js/enhancement.mjs')]]);
  for (const entry of fs.readdirSync(source, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    for (const name of [`_${entry.name}.scss`, `${entry.name}.mjs`]) {
      const file = path.join(source, entry.name, name);
      if (fs.existsSync(file)) assets.set(name, file);
    }
  }
  for (const [name, file] of assets) {
    const target = path.join(output, name);
    // Sibling source folders become siblings in the published flat directory.
    const contents = fs.readFileSync(file, 'utf8').replace(
      /^(.*?\bfrom |@use )(['"])\.\.\/[^'"]*\/([^/'"]+)\2/gm,
      '$1$2./$3$2'
    );
    if (!fs.existsSync(target) || contents !== fs.readFileSync(target, 'utf8')) {
      fs.writeFileSync(target, contents);
    }
  }
  for (const name of fs.readdirSync(output)) {
    if (!assets.has(name) && /\.(scss|mjs)$/.test(name)) fs.unlinkSync(path.join(output, name));
  }
}

stage();
if (process.argv.includes('--watch')) {
  // Match the Storybook polling strategy on mounted workspaces.
  setInterval(stage, 500);
}
