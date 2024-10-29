import { Style } from '@epo/epods-svg-icons/lib/Icons/Style'; // theme
import { ViewCompact } from '@epo/epods-svg-icons/lib/Icons/ViewCompact'; // patterns
import React from 'react';

export const infoDescription = {
  name: 'Combobox',
  version: 'v4.0.0',
  category: 'Overlays',
  type: 'Atomic component',
  based: 'BaseWeb',
  drupal: 'https://batavia.internal.epo.org/designsystemmaster/assets/overlays/combobox',
  figma: 'https://www.figma.com/design/y4uuRPB9gh8v8qxIVKr8Mt/UI-kit-3.1---Current',
  storybook:
    'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-docs/?path=/docs/combobox--playground-lite',
  repository: 'ssh://git@bitbucket-p.internal.epo.org:7999/common/epo-designsystem-components.git',
  original: 'https://baseweb.design/components/combobox/',
  usedby: [],
  uses: [],
  changelog: [
    { type: 'RELEASE', version: '4.0.0', description: 'New major version released.' }
  ],
};

export const examplesJson = [
  {
    group: 'Patterns',
    icon: ({ size, color }: any) => <ViewCompact size={size} color={color} />,
    examples: [
      {
        title: 'Custom Value Label',
        storyId: 'forms-select-patterns-custom-selected-label--custom-selected-label',
        cols: 'col-md-12 col-lg-6',
        tags: [
          { label: 'Pattern', theme: 'info' },
          { label: 'v2.0', theme: 'danger' },
          { label: 'v3.0', theme: 'positive' },
        ],
      },
      {
        title: 'Item Before Depending On Status',
        storyId: 'forms-select-patterns-start-enhancer-status--start-enhancer-status',
        cols: 'col-md-12 col-lg-6',
        tags: [
          { label: 'Pattern', theme: 'info' },
          { label: 'v2.0', theme: 'danger' },
          { label: 'v3.0', theme: 'positive' },
        ],
      },
      {
        title: 'Popover enhancers',
        storyId: 'forms-select-patterns-popover-enhancer--popover-enhancer',
        cols: 'col-md-12 col-lg-6',
        tags: [
          { label: 'Pattern', theme: 'info' },
          { label: 'v2.0', theme: 'danger' },
          { label: 'v3.0', theme: 'positive' },
        ],
      },
    ],
  },
  {
    group: 'Variants',
    icon: ({ size, color }: any) => <Style size={size} color={color} />,
    examples: [
      {
        title: 'Filter',
        storyId: 'forms-select-variants--filter',
        cols: 'col-md-12',
        tags: [
          { label: 'Basic', theme: 'info' },
          { label: 'v2.0', theme: 'positive' },
          { label: 'v3.0', theme: 'positive' },
        ],
      },
      {
        title: 'Custom Width Item List',
        storyId: 'forms-select-variants--custom-width-item-list',
        cols: 'col-md-12',
        tags: [
          { label: 'Basic', theme: 'info' },
          { label: 'v2.0', theme: 'positive' },
          { label: 'v3.0', theme: 'positive' },
        ],
      },
    ],
  },
];
