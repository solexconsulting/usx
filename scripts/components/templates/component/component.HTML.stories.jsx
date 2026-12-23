import React from 'react';
import { expect } from 'storybook/test';
import react from '../{{kebab}}.react-snapshot.html?raw';
import django from '../{{kebab}}.django-snapshot.html?raw';

export default {
  id: 'html-usx-{{kebab}}',
  title: 'Components/{{group}}/{{Name}}/HTML',
  tags: ['USX', 'autodocs'],
};

const play = async ({ canvasElement }) => {
  await expect(canvasElement.querySelector('.usx-{{kebab}}')).toBeInTheDocument();
};

const snapshot = (html) => ({
  parameters: { docs: { source: { code: html } } },
  render: () => <div dangerouslySetInnerHTML={{ __html: html }} />,
});

export const AllVariantsReact = { ...snapshot(react), play, name: 'All Variants (React)' };
export const AllVariantsDjango = { ...snapshot(django), play, name: 'All Variants (Django)' };
