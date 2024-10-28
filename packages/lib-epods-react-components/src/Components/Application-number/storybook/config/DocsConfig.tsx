import { Style } from '../../../../Icons/Style'; // theme
import { ViewCompact } from '../../../../Icons/ViewCompact'; // patterns
import { Transform } from '../../../../Icons/Transform'; // Variants
import { DevicesOther } from '../../../../Icons/DevicesOther'; // STATUS
import { AvatarOverrides } from './DocsOverrides';
import React from 'react';

export const infoDescription = {
  name: 'Application number',
  version: 'v3.0.25',
  category: 'EPO custom',
  type: 'Atomic component',
  drupal: 'https://batavia.internal.epo.org/designsystemmaster/assets/information/avatar',
  figma: 'https://www.figma.com/file/Nk3Qxy3Gwx0p167KLAL6gd/3.0-Button',
  storybook:
    'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-docs/?path=/docs/button--playground-lite',
  repository: 'ssh://git@bitbucket-p.internal.epo.org:7999/common/epo-designsystem-components.git',
  changelog: [{ type: 'RELEASE', version: '3.0.0', description: 'New major version released.' }],
};

// GROUPS: responsive (DevicesOther)
export const examplesJson = [
  {
    group: 'Theme and layout',
    icon: ({ size, color }: any) => <Style size={size} color={color} />,
    examples: [
      {
        title: 'Base example',
        storyId: 'epo-applicationnumber-themeandlayout-basic--basic',
        cols: 'col-md-12 col-lg-12',
        tags: [
          { label: 'Basic', theme: 'info' },
          { label: 'v2.0', theme: 'danger' },
          { label: 'v3.0', theme: 'positive' },
        ],
      },
      {
        title: 'Dossier',
        storyId: 'epo-applicationnumber-themeandlayout-dossier--dossier',
        cols: 'col-md-12 col-lg-12',
        tags: [
          { label: 'Basic', theme: 'info' },
          { label: 'v2.0', theme: 'danger' },
          { label: 'v3.0', theme: 'positive' },
        ],
      },
      {
        title: 'No phase',
        storyId: 'epo-applicationnumber-themeandlayout-nophase--nophase',
        cols: 'col-md-12 col-lg-12',
        tags: [
          { label: 'Basic', theme: 'info' },
          { label: 'v2.0', theme: 'danger' },
          { label: 'v3.0', theme: 'positive' },
        ],
      },
    ],
  },
  {
    group: 'Events',
    icon: ({ size, color }: any) => <Transform size={size} color={color} />,
    examples: [
      {
        title: 'Callbacks',
        storyId: 'epo-applicationnumber-events-callbacks--callbacks',
        cols: 'col-md-12 col-lg-12',
        tags: [
          { label: 'Full code', theme: 'info' },
          { label: 'v2.0', theme: 'danger' },
          { label: 'v3.0', theme: 'positive' },
        ],
      },
    ],
  },
  {
    group: 'Patterns',
    icon: ({ size, color }: any) => <ViewCompact size={size} color={color} />,
    examples: [
      {
        title: 'Menu',
        storyId: 'epo-applicationnumber-patterns-menu--menu',
        cols: 'col-md-12 col-lg-12',
        tags: [
          { label: 'Pattern', theme: 'info' },
          { label: 'v2.0', theme: 'danger' },
          { label: 'v3.0', theme: 'positive' },
        ],
      },
      {
        title: 'Application number callbacks',
        storyId: 'epo-applicationnumber-patterns-menu--application-number-callbacks',
        cols: 'col-md-12 col-lg-12',
        tags: [
          { label: 'Pattern', theme: 'info' },
          { label: 'v2.0', theme: 'danger' },
          { label: 'v3.0', theme: 'positive' },
        ],
      },
      {
        title: 'Apply custom format value before copy',
        storyId: 'epo-applicationnumber-patterns-menu--apply-custom-format-value-before-copy',
        cols: 'col-md-12 col-lg-12',
        tags: [
          { label: 'Pattern', theme: 'info' },
          { label: 'v2.0', theme: 'danger' },
          { label: 'v3.0', theme: 'positive' },
        ],
      },
      {
        title: 'Display dossier number and publication number',
        storyId: 'epo-applicationnumber-patterns-menu--display-dossier-number-and-publication-number',
        cols: 'col-md-12 col-lg-12',
        tags: [
          { label: 'Pattern', theme: 'info' },
          { label: 'v2.0', theme: 'danger' },
          { label: 'v3.0', theme: 'positive' },
        ],
      },
      {
        title: 'Display only publication number',
        storyId: 'epo-applicationnumber-patterns-menu--display-only-publication-number',
        cols: 'col-md-12 col-lg-12',
        tags: [
          { label: 'Pattern', theme: 'info' },
          { label: 'v2.0', theme: 'danger' },
          { label: 'v3.0', theme: 'positive' },
        ],
      },
    ],
  },
];
