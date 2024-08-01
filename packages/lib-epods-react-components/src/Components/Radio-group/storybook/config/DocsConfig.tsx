import React from 'react';
import { ViewCompact } from '@epo/epods-svg-icons/lib/Icons/ViewCompact'; // patterns
import { ButtonGroupOverrides } from './DocsOverrides';

export const infoDescription = {
  name: 'RadioGroup',
  version: 'v3.0.25',
  category: 'Basics',
  type: 'Atomic component',
  based: 'BaseWeb',
  drupal: 'https://batavia.internal.epo.org/designsystemmaster/assets/form/checkbox',
  figma: 'https://www.figma.com/file/Nk3Qxy3Gwx0p167KLAL6gd/3.0-Checkbox',
  storybook:
    'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-docs/?path=/docs/checkbox--playground-lite',
  repository: 'ssh://git@bitbucket-p.internal.epo.org:7999/common/epo-designsystem-components.git',
  original: 'https://v9.baseweb.design/components/checkbox/',
  usedby: ['Table'],
  uses: ['Radio', 'Label'],
  changelog: [
    { type: 'RELEASE', version: '3.0.0', description: 'New major version released.' },
    { type: 'Feature', version: '3.0.2', description: 'New sizes available.' },
  ],
  overridesID: <ButtonGroupOverrides />,
};

// GROUPS: responsive (DevicesOther)
export const examplesJson = [
  {
    group: 'Patterns',
    icon: ({ size, color }) => <ViewCompact size={size} color={color} />,
    examples: [
      {
        title: 'Horizontal layout',
        storyId: 'forms-radiogroup-theme-and-layout-horizontal-layout--horizontal-layout',
        cols: 'col-md-12',
        tags: [
          { label: 'Pattern', theme: 'info' },
          { label: 'v2.0', theme: 'positive' },
          { label: 'v3.0', theme: 'positive' },
        ],
      },
      {
        title: 'Horizontal layout',
        storyId: 'forms-radiogroup-theme-and-layout-vertical-layout--vertical-layout',
        cols: 'col-md-12',
        tags: [
          { label: 'Pattern', theme: 'info' },
          { label: 'v2.0', theme: 'positive' },
          { label: 'v3.0', theme: 'positive' },
        ],
      },
    ],
  },
];
