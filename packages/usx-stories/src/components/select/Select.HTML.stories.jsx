import React from 'react';
import markup from '../../../../usx-react/src/components/select/select.html?raw';
import reactSnapshot from '../../../../usx-react/src/components/select/select.react-snapshot.html?raw';
import djangoSnapshot from '../../../../usx-react/src/components/select/select.django-snapshot.html?raw';
import { expect, userEvent } from 'storybook/test';
import { storyDefs } from './Select.React.stories.jsx';
import { checkField } from '../../utils/formChecks.js';
import { createAllVariantsPlay, sectionFor, sectionTitle } from '../../utils/playHelpers.js';

export default {
  title: 'HTML/USWDS/Select',
  tags: ['USWDS', 'autodocs'],
};

export const Default = {
  parameters: { docs: { source: { code: markup } } },
  render: () => <div dangerouslySetInnerHTML={{ __html: markup }} />,
};

const checks = Object.fromEntries(
  Object.entries(storyDefs).map(([key, def]) => [
    sectionTitle(key),
    async (group) => {
      // Select renders the prompt as an option, unlike text fields.
      await checkField(group, { ...def, placeholder: undefined }, { tag: 'SELECT', rendersSuccessMessage: true });
      if (def.labelClassName) await expect(group.querySelector('label')).toHaveClass(def.labelClassName);
      const select = group.querySelector('select');
      await expect(select).toHaveClass('usa-select', 'usx-select');

      const hasPlaceholder = def.placeholder !== false;
      const expectedOptions = hasPlaceholder
        ? [{ value: '', label: def.placeholder ?? 'Select an option' }, ...def.options]
        : def.options;
      await expect([...select.options].map(({ value, textContent }) => ({ value, label: textContent.trim() }))).toEqual(expectedOptions);
      if (hasPlaceholder) {
        await expect(select.options[0].disabled).toBe(Boolean(def.required));
        await expect(select.options[0].hidden).toBe(Boolean(def.required));
      }
      const fallback = hasPlaceholder ? '' : def.options[0].value;
      await expect(select.value).toBe(def.value ?? def.defaultValue ?? fallback);
    },
  ])
);

const play = async (context) => {
  await createAllVariantsPlay(checks)(context);
  await context.step('Choosing', async () => {
    const select = sectionFor(context.canvasElement, 'Default').querySelector('select');
    await userEvent.selectOptions(select, storyDefs.Default.options[1].value);
    await expect(select).toHaveValue(storyDefs.Default.options[1].value);
    await expect(select.selectedOptions[0]).toHaveTextContent(storyDefs.Default.options[1].label);
  });
  await context.step('Each real option emits its own value without a placeholder', async () => {
    const select = sectionFor(context.canvasElement, 'No Placeholder').querySelector('select');
    const values = storyDefs.NoPlaceholder.options.map(({ value }) => value);
    const changed = [];
    select.addEventListener('change', (event) => changed.push(event.target.value));
    for (const value of [...values.slice(1), values[0]]) {
      await userEvent.selectOptions(select, value);
      await expect(select).toHaveValue(value);
    }
    await expect(changed).toEqual([...values.slice(1), values[0]]);
  });
  await context.step('Required validation waits for a real choice', async () => {
    const select = sectionFor(context.canvasElement, 'Required').querySelector('select');
    await expect(select).toBeInvalid();
    await userEvent.selectOptions(select, storyDefs.Required.options[0].value);
    await expect(select).toBeValid();
  });
};

export const AllVariantsReact = {
  name: 'All Variants (React)',
  parameters: {
    docs: {
      source: {
        code: reactSnapshot,
      },
    },
  },
  render: () => {
    return <div dangerouslySetInnerHTML={{ __html: reactSnapshot }} />;
  },
  play,
};

export const AllVariantsDjango = {
  name: 'All Variants (Django)',
  parameters: {
    docs: {
      source: {
        code: djangoSnapshot,
      },
    },
  },
  render: () => {
    return <div dangerouslySetInnerHTML={{ __html: djangoSnapshot }} />;
  },
  play,
};
