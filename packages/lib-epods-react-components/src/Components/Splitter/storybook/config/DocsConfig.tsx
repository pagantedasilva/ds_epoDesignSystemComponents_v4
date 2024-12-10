import { Style } from '@epo/epods-svg-icons/lib/Icons/Style';
import React from 'react';

export const infoDescription = {
  name: 'Dialog',
  version: 'v4.0.1',
  category: 'Basics',
  type: 'Atomic component',
  based: 'primereact',
  drupal: '',
  figma: '',
  storybook: '',
  repository: '',
  original: '',
  changelog: [{ type: 'RELEASE', version: '4.0.1', description: 'New minor version released.' }],
};

export const examplesJson = [
  {
    group: 'Layout',
    icon: ({ size, color }) => <Style size={size} color={color} />,
    examples: [
      {
        title: 'Layouts',
        storyId: 'navigation-splitter-splitter-layouts--splitter-layouts',
        cols: 'col-md-12',
        tags: [{ label: 'Basic', theme: 'info' }],
      },
    ],
  },
];
