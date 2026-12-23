import React, { useState } from 'react';
import { expect, userEvent, within } from 'storybook/test';
import Checkbox from '../../../usx-components/src/checkbox/Checkbox.tsx';
import CheckboxGroup from '../../../usx-components/src/checkbox-group/CheckboxGroup.tsx';
import Switch from '../../../usx-components/src/switch/Switch.tsx';
import RadioButtons from '../../../usx-components/src/radio-buttons/RadioButtons.tsx';
import Input from '../../../usx-components/src/input/Input.tsx';
import TextArea from '../../../usx-components/src/text-area/TextArea.tsx';
import Select from '../../../usx-components/src/select/Select.tsx';

const choices = [{ label: 'First', value: 'first' }, { label: 'Second', value: 'second' }];

function Fields() {
  const [second, setSecond] = useState(false);
  const value = second ? 'second' : 'first';
  const changeOption = (event) => setSecond(event.currentTarget.value === 'second');
  const changeCheck = (event) => setSecond(event.currentTarget.checked);

  return (
    <>
      <button type="button" onClick={() => setSecond(true)}>Set second option</button>
      <form id="external-form" />
      <Checkbox id="controlled-checkbox" label="Controlled checkbox" name="confirmed"
        value="yes" checked={second} defaultChecked readOnly form="external-form" />
      <Checkbox id="uncontrolled-checkbox" label="Uncontrolled checkbox" defaultChecked />
      <Switch id="controlled-switch" label="Controlled switch" checked={second} onChange={changeCheck} />
      <CheckboxGroup name="controlled-group" legend="Checkbox group" checkboxProps={[
        { id: 'group-checkbox', label: 'Group checkbox', checked: second, onChange: changeCheck },
      ]} />
      <RadioButtons name="controlled-radios" legend="Radio options" options={choices}
        value={value} onChange={changeOption} />
      <Input id="controlled-input" label="Text input" value={value} readOnly />
      <TextArea id="controlled-textarea" label="Text area" value={value} readOnly />
      <Select id="controlled-select" label="Choice" options={choices}
        value={value} onChange={changeOption} />
    </>
  );
}

export default { id: 'html-uswds-native-form-controls', title: 'Behavior/Controlled Form Inputs' };

export const ControlledProps = {
  name: 'Controlled Form Inputs',
  render: () => (
    <div className="usa-prose usx-prose">
      <h1>Controlled form inputs</h1>
      <p>
        Change a switch, radio button, or selection to update the controlled fields together.
        The uncontrolled checkbox keeps its own state.
      </p>
      <Fields />
      <nav aria-label="Related form control patterns">
        <p>
          Compare validation states in Form Controls for{' '}
          <a href="./?path=/story/states-form-controls--react-components" target="_top">React</a>
          {' '}and <a href="./?path=/story/states-form-controls--django-components" target="_top">Django</a>.
        </p>
      </nav>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const checkboxes = ['Controlled checkbox', 'Controlled switch', 'Group checkbox']
      .map((label) => canvas.getByLabelText(label));
    const first = canvas.getByRole('radio', { name: 'First' });
    const second = canvas.getByRole('radio', { name: 'Second' });
    const select = canvas.getByRole('combobox', { name: 'Choice' });
    const textFields = [canvas.getByLabelText('Text input'), canvas.getByLabelText('Text area'), select];

    for (const input of checkboxes) await expect(input).not.toBeChecked();
    for (const input of textFields) await expect(input).toHaveValue('first');
    await expect(first).toBeChecked();
    await expect(checkboxes[0]).toHaveAttribute('form', 'external-form');
    await expect(checkboxes[0]).toHaveAttribute('readonly');

    await userEvent.click(canvas.getByRole('button', { name: 'Set second option' }));
    await expect(canvas.getByLabelText('Controlled checkbox')).toBe(checkboxes[0]);
    for (const input of checkboxes) await expect(input).toBeChecked();
    await expect(new FormData(checkboxes[0].form).get('confirmed')).toBe('yes');
    for (const input of textFields) await expect(input).toHaveValue('second');
    await expect(first).not.toBeChecked();
    await expect(second).toBeChecked();

    await userEvent.selectOptions(select, 'first');
    await expect(first).toBeChecked();
    await expect(checkboxes[0]).not.toBeChecked();
    const uncontrolled = canvas.getByLabelText('Uncontrolled checkbox');
    await expect(uncontrolled).toBeChecked();
    await userEvent.click(uncontrolled);
    await expect(uncontrolled).not.toBeChecked();
  },
};
