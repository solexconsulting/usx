#!/usr/bin/env node
// Scaffold one shared source folder, then refresh the published entry points.
import fs from 'node:fs';
import { storyGroups } from '../lib/story-groups.js';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import {
  COMPONENTS_DIR,
  USX_INDEX_SCSS,
  loadComponentConfigs,
  printErrors,
  rel,
  toKebab,
  toPascal,
} from '../lib/component-configs.js';

const [rawName, group = 'data'] = process.argv.slice(2);
if (!rawName || !Object.hasOwn(storyGroups, group)) {
  console.error('Usage: pnpm new-component <ComponentName> [group]');
  console.error('Groups: ' + Object.keys(storyGroups).join(', '));
  process.exit(2);
}

const Name = toPascal(rawName);
const kebab = toKebab(Name);
const templatesDir = path.join(import.meta.dirname, 'templates', 'component');
const targetDir = path.join(COMPONENTS_DIR, kebab);
const storiesDir = path.join(targetDir, 'stories');

if (fs.existsSync(targetDir) && fs.readdirSync(targetDir).length) {
  console.error(`Component directory already exists and is not empty: ${rel(targetDir)}`);
  process.exit(3);
}

const render = (file) =>
  fs
    .readFileSync(path.join(templatesDir, file), 'utf8')
    .replace(/{{group}}/g, storyGroups[group])
    .replace(/{{Name}}/g, Name)
    .replace(/{{kebab}}/g, kebab);

function write(dest, contents) {
  if (fs.existsSync(dest)) {
    console.log(`Skipping existing ${rel(dest)}`);
    return;
  }
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.writeFileSync(dest, contents, 'utf8');
  console.log(`Created ${rel(dest)}`);
}

for (const file of fs.readdirSync(templatesDir)) {
  const contents = render(file);
  if (file.endsWith('.stories.jsx')) {
    write(path.join(storiesDir, file.replace('component', Name)), contents);
  } else if (file.endsWith('.scss')) {
    write(path.join(targetDir, `_${kebab}.scss`), contents);
  } else {
    write(
      path.join(targetDir, file.replace('component', kebab).replace('Component', Name)),
      contents
    );
  }
}

// The default scaffold renders identical, id-free markup in both renderers.
const snapshot = '<h3 class="site-preview-heading">Default</h3>\n' + render('component.html');
for (const renderer of ['react', 'django']) {
  write(path.join(targetDir, `${kebab}.${renderer}-snapshot.html`), snapshot);
}

const forwardLine = `@forward './generated/${kebab}';`;
const indexScss = fs.readFileSync(USX_INDEX_SCSS, 'utf8');
if (!indexScss.includes(forwardLine)) {
  fs.writeFileSync(USX_INDEX_SCSS, `${indexScss.trimEnd()}\n${forwardLine}\n`, 'utf8');
  console.log(`Added ${forwardLine} to ${rel(USX_INDEX_SCSS)}`);
}

const { errors } = loadComponentConfigs();
if (errors.size) {
  printErrors(errors);
  process.exit(1);
}

for (const script of ['generate-exports.js', 'generate-contracts.js']) {
  execFileSync(process.execPath, [path.join(import.meta.dirname, script)], { stdio: 'inherit' });
}

console.log(`\nComponent ${Name} scaffolded at ${rel(targetDir)}`);
