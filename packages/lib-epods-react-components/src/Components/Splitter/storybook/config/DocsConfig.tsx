import { Style } from '@epo/epods-svg-icons/lib/Icons/Style';
import React from 'react';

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
