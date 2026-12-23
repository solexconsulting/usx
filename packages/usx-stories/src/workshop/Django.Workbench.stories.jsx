import React from 'react';
import Workbench from './django-workbench/Workbench.jsx';
import './django-workbench.css';

export default {
  id: 'documentation-usx-django-workbench', title: 'Workshop/Django Workbench',
  parameters: { layout: 'fullscreen' },
};

export const Default = {
  name: 'Django Workbench',
  render: () => <Workbench />
};
