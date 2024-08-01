import { Style } from '@epo/epods-svg-icons/lib/Icons/Style'; // theme
import { ViewCompact } from '@epo/epods-svg-icons/lib/Icons/ViewCompact'; // patterns
import React from 'react';
import { ButtonGroupOverrides } from './DocsOverrides';

// GROUPS: responsive (DevicesOther)

export const infoDescription = {
  name: 'Dialog',
  version: 'v3.0.25',
  category: 'Basics',
  type: 'Atomic component',
  based: 'BaseWeb',
  drupal: '',
  figma: '',
  storybook: '',
  repository: '',
  original: '',
  uses: ['Icon'],
  changelog: [{ type: 'RELEASE', version: '3.0.0', description: 'New major version released.' }],
  overridesID: <ButtonGroupOverrides />,
};

export const examplesJson = [
  {
    group: 'Theme and layout',
    icon: ({ size, color }) => <Style size={size} color={color} />,
    examples: [
      {
        title: 'Sizes',
        storyId: 'overlays-dialog-themeandlayout-sizes--sizes',
        cols: 'col-md-12',
        tags: [
          { label: 'Basic', theme: 'info' },
          { label: 'v2.0', theme: 'positive' },
          { label: 'v3.0', theme: 'positive' },
        ],
      },
    ],
  },
  {
    group: 'Patterns',
    icon: ({ size, color }) => <ViewCompact size={size} color={color} />,
    examples: [
      {
        title: 'Footer',
        storyId: 'overlays-dialog-dialogfooter--example',
        cols: 'col-md-12 col-lg-6',
        tags: [
          { label: 'Pattern', theme: 'info' },
          { label: 'v2.0', theme: 'danger' },
          { label: 'v3.0', theme: 'positive' },
        ],
      },
      {
        title: 'Avoid re-render example',
        storyId: 'overlays-dialog-avoidrerenderingmodal--example',
        cols: 'col-md-12 col-lg-6',
        tags: [
          { label: 'Pattern', theme: 'info' },
          { label: 'v2.0', theme: 'danger' },
          { label: 'v3.0', theme: 'positive' },
        ],
      },
    ],
  },
];
