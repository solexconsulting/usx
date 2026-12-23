import fs from 'node:fs';
import path from 'node:path';
import Ajv from 'ajv';
import { COMPONENTS_DIR, rel } from './component-configs.js';

const read = (file) => JSON.parse(fs.readFileSync(file, 'utf8'));
const ajv = new Ajv({ allErrors: true });
export const guidanceSchema = read(path.join(COMPONENTS_DIR, '../guidance.schema.json'));
const validate = ajv.compile(guidanceSchema);

export function guidanceErrors(name, entry, names) {
  if (!validate(entry)) return [ajv.errorsText(validate.errors, { dataVar: name })];
  const errors = [];
  const seen = new Set([name]);
  for (const target of [...entry.alternatives.map(({ component }) => component), ...(entry.related ?? [])]) {
    if (!names.has(target)) errors.push(`Unknown component "${target}"`);
    if (seen.has(target)) errors.push(`Repeated or self reference "${target}"`);
    seen.add(target);
  }
  return errors;
}

// The shared guide uses the same text and source rules as individual entries.
const { text, list } = guidanceSchema.definitions;
const validateShared = ajv.compile({
  definitions: guidanceSchema.definitions,
  type: 'object',
  required: ['principles', 'comparisons'],
  properties: {
    comparisons: {
      type: 'object', minProperties: 1, propertyNames: text,
      additionalProperties: { ...list, minItems: 2 },
    },
  },
  additionalProperties: {
    type: 'object',
    required: ['title', 'intro', 'sections'],
    additionalProperties: false,
    properties: {
      title: text,
      intro: text,
      sections: { type: 'object', minProperties: 1, propertyNames: text, additionalProperties: text },
      references: guidanceSchema.properties.references,
    },
  },
});

export function sharedGuidanceErrors(topics, names) {
  if (!validateShared(topics)) return [ajv.errorsText(validateShared.errors)];
  const errors = [];
  for (const [task, choices] of Object.entries(topics.comparisons)) {
    for (const name of choices) {
      if (!names.has(name)) errors.push(`Unknown component "${name}" in "${task}"`);
    }
  }
  return errors;
}

export function loadGuidance(componentNames) {
  const names = new Set(componentNames);
  const entries = {};
  const sharedFile = path.join(COMPONENTS_DIR, '../design-guidance.json');
  const shared = read(sharedFile);
  const errors = sharedGuidanceErrors(shared, names).map((issue) => `${rel(sharedFile)}: ${issue}`);
  for (const name of names) {
    const file = path.join(COMPONENTS_DIR, name, 'guidance.json');
    try {
      entries[name] = read(file);
      for (const issue of guidanceErrors(name, entries[name], names)) {
        errors.push(`${rel(file)}: ${issue}`);
      }
    } catch (error) {
      errors.push(`${rel(file)}: ${error.message}`);
    }
  }
  if (errors.length) throw new Error(errors.join('\n'));
  return { components: entries, shared };
}
