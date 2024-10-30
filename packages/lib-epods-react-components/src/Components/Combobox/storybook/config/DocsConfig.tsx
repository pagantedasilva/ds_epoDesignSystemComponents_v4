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
    group: 'Theme and layout',
    icon: ({ size, color }: any) => <ViewCompact size={size} color={color} />,
    examples: [
      {
        title: 'Themes',
        storyId: 'forms-combobox-theme-and-layout-themes--themes',
        cols: 'col-12',
        tags: [
          { label: 'Pattern', theme: 'info' },
          { label: 'v3.0', theme: 'positive' },
          { label: 'v4.0', theme: 'positive' },
        ],
      },
      {
        title: 'Sizes',
        storyId: 'forms-combobox-theme-and-layout-sizes--sizes',
        cols: 'col-12',
        tags: [
          { label: 'Pattern', theme: 'info' },
          { label: 'v3.0', theme: 'positive' },
          { label: 'v4.0', theme: 'positive' },
        ],
      },
    ],
  },
  {
    group: 'Patterns',
    icon: ({ size, color }: any) => <ViewCompact size={size} color={color} />,
    examples: [
      {
        title: 'Async call',
        storyId: 'forms-combobox-patterns-async-call--async-call',
        cols: 'col-md-12 col-lg-6',
        tags: [
          { label: 'Pattern', theme: 'info' },
          { label: 'v3.0', theme: 'info' },
          { label: 'v4.0', theme: 'positive' },
        ],
      },
      {
        title: 'Node replacement',
        storyId: 'forms-combobox-patterns-node-replacement--node-replacement',
        cols: 'col-md-12 col-lg-6',
        tags: [
          { label: 'Pattern', theme: 'info' },
          { label: 'v3.0', theme: 'info' },
          { label: 'v4.0', theme: 'positive' },
        ],
      },
      {
        title: 'Combobox search',
        storyId: 'forms-combobox-patterns-search--search',
        cols: 'col-md-12 col-lg-6',
        tags: [
          { label: 'Pattern', theme: 'info' },
          { label: 'v3.0', theme: 'info' },
          { label: 'v4.0', theme: 'positive' },
        ],
      },
      {
        title: 'Combobox overrides',
        storyId: 'forms-combobox-patterns-overrides--overrides',
        cols: 'col-md-12 col-lg-6',
        tags: [
          { label: 'Pattern', theme: 'info' },
          { label: 'v3.0', theme: 'info' },
          { label: 'v4.0', theme: 'positive' },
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
  {
    group: 'Behaviours',
    icon: ({ size, color }: any) => <Style size={size} color={color} />,
    examples: [
      {
        title: 'Combobox auto focus on select',
        storyId: 'forms-combobox-patterns-overrides--overrides',
        cols: 'col-md-12',
        tags: [
          { label: 'Basic', theme: 'info' },
          { label: 'v2.0', theme: 'positive' },
          { label: 'v3.0', theme: 'positive' },
        ],
      }
    ],
  },
];
