import { Style } from '../../../../Icons/Style'; // theme
import { ViewCompact } from '../../../../Icons/ViewCompact'; // patterns
import { Transform } from '../../../../Icons/Transform'; // Variants
import { Sitemap } from '../../../../Icons/Sitemap'; // STATUS
import React from 'react';
import { ButtonGroupOverrides } from './DocsOverrides';
import { dialogSignalsBase64 } from './img/signals';
import { ButtonOverrides } from '../../../Button/storybook/config/DocsOverrides';

// GROUPS: responsive (DevicesOther)

export const infoDescription = {
  name: 'Floating UI',
  version: 'v3.0.25',
  category: 'Experimental',
  type: 'Pattern',
  based: 'Custom',
  drupal: 'https://batavia.internal.epo.org/designsystemmaster/assets', // TODO
  storybook:
    'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-docs/', // TODO
  repository: 'ssh://git@bitbucket-p.internal.epo.org:7999/common/epo-designsystem-components.git',
  original: '',
  usedby: ['TabsAdvanced'],
  uses: ['Icon', 'Button', 'Popover', 'List'],
  changelog: [
    { type: 'RELEASE', version: '3.0.0', description: 'New major version released.' },
    { type: 'Feature', version: '3.0.2', description: 'New sizes available.' },
  ],
  overridesID: <ButtonOverrides />,
};

export const examplesJson = [
  {
    group: 'Patterns',
    icon: ({ size, color }: any) => <ViewCompact size={size} color={color} />,
    examples: [
      {
        title: 'Dropdown button',
        storyId: 'experimental-floatingui-patterns--dropdown-button',
        cols: 'col-md-12 col-lg-6',
        tags: [
          { label: 'Pattern', theme: 'info' },
          { label: 'v2.0', theme: 'danger' },
          { label: 'v3.0', theme: 'positive' },
        ],
      },
      {
        title: 'Context menu',
        storyId: 'experimental-floatingui-patterns--context-menu',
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
