import React from 'react';
import { ViewCompact } from '@epo/epods-svg-icons/lib/Icons/ViewCompact'; // patterns
import { Transform } from '@epo/epods-svg-icons/lib/Icons/Transform'; // Variants
import { ButtonOverrides } from './DocsOverrides';

export const infoDescription = {
  name: 'Checkbox',
  version: 'v4.0.0',
  category: 'Basics',
  type: 'Atomic component',
  based: 'BaseWeb',
  drupal: 'https://designsystem.internal.epo.org/neutral-components/checkbox',
  figma: 'https://www.figma.com/file/Nk3Qxy3Gwx0p167KLAL6gd/3.0-Checkbox',
  storybook: 'https://pages.git.epo.org/web/ds_epoDesignSystemComponents/?path=/story/forms-checkbox--playground',
  repository: 'ssh://git@bitbucket-p.internal.epo.org:7999/common/epo-designsystem-components.git',
  original: 'https://v9.baseweb.design/components/checkbox/',
  usedby: ['Table', 'Filters'],
  uses: [],
  changelog: [
    { type: 'RELEASE', version: '3.0.0', description: 'New major version released.' },
    { type: 'Feature', version: '3.0.2', description: 'New sizes available.' },
    { type: 'RELEASE', version: '4.0.0', description: 'New major version released.' },
  ],
  overridesID: <ButtonOverrides />,
};

// GROUPS: responsive (DevicesOther)
export const examplesJson = [
  {
    group: 'Variants',
    icon: ({ size, color }) => <Transform size={size} color={color} />,
    examples: [
      {
        title: 'Checkmark icon',
        storyId: 'forms-checkbox-variants-icons--icons',
        cols: 'col-md-12 col-lg-6',
        tags: [
          { label: 'Basic', theme: 'info' },
          { label: 'v2.0', theme: 'warning' },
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
        title: 'Nested group',
        storyId: 'forms-checkbox-patterns-nested-groups--nested-groups',
        cols: 'col-md-12 col-lg-6',
        tags: [
          { label: 'Pattern', theme: 'info' },
          { label: 'v2.0', theme: 'positive' },
          { label: 'v3.0', theme: 'positive' },
        ],
      },
      {
        title: 'Horizontal layout',
        storyId: 'forms-checkbox-patterns-horizontal-layout--horizontal-layout',
        cols: 'col-md-12',
        tags: [
          { label: 'Pattern', theme: 'info' },
          { label: 'v2.0', theme: 'positive' },
          { label: 'v3.0', theme: 'positive' },
        ],
      },
      {
        title: 'Horizontal layout',
        storyId: 'forms-checkbox-patterns-vertical-layout--vertical-layout',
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
