#!/usr/bin/env node
// Compiles src/contracts.js (the canonical CMS contract manifest) into a
// plain dist/component-contracts.json for non-JS consumers (e.g. the SOLEX
// CMS). Mirrors packages/usx-theme/build.js's theme-manifest.json emission.
import { guidanceSchema, loadGuidance } from '../../../scripts/lib/design-guidance.js';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const distDir = path.join(__dirname, '..', 'dist');
const contractsPath = path.join(__dirname, '..', 'src', 'contracts.js');

const { componentContracts } = await import(contractsPath);

const { components: guidance, shared } = loadGuidance(Object.keys(componentContracts.components));
fs.mkdirSync(distDir, { recursive: true });
function writeJSON(name, value) {
  fs.writeFileSync(path.join(distDir, name), JSON.stringify(value, null, 2) + '\n');
}

writeJSON('component-contracts.json', componentContracts);
writeJSON('guidance.json', guidance);
writeJSON('guidance.schema.json', guidanceSchema);
writeJSON('design-guidance.json', shared);
fs.writeFileSync(path.join(distDir, 'guidance.js'), `export default ${JSON.stringify(guidance)};\n`);
console.log(`Wrote contracts and design guidance for ${Object.keys(guidance).length} components`);
