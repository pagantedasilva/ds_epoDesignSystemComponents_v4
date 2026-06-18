import React from 'react';
import { MIcon } from '../../../Icon';

export const infoDescription = {
  name: 'Application number',
  version: 'v4.0.0',
  category: 'EPO custom',
  type: 'Atomic component',
  drupal: 'https://designsystem.internal.epo.org/neutral-components/application-number',
  figma:
    'https://www.figma.com/design/y4uuRPB9gh8v8qxIVKr8Mt/branch/GHxUERk9wdzzukVJtyddH4/UI-kit-3.1---Next-(BETA)?node-id=385-21580&t=N75QnGNW5LAzlD0A-0',
  storybook:
    'https://pages.git.epo.org/web/ds_epoDesignSystemComponents/?path=/story/epo-applicationnumber--playground-lite',
  repository: 'https://git.epo.org/web/ds_epoDesignSystemComponents.git',
  changelog: [{ type: 'RELEASE', version: '4.0.0', description: 'New major version released.' }],
};

// GROUPS: responsive (DevicesOther)
export const examplesJson = [
  {
    group: 'Theme and layout',
    icon: ({ size, color }: any) => <MIcon icon="style" size={size} color={color} />,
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
      {
        title: 'Custom phase variants',
        storyId: 'epo-applicationnumber-themeandlayout-customphase--custom-phase-variants',
        cols: 'col-md-12 col-lg-12',
        tags: [
          { label: 'CustomPhase', theme: 'info' },
          { label: 'v4.0', theme: 'positive' },
        ],
      },
      {
        title: 'Custom phase with dossier',
        storyId: 'epo-applicationnumber-themeandlayout-customphase--custom-phase-with-dossier',
        cols: 'col-md-12 col-lg-12',
        tags: [
          { label: 'CustomPhase', theme: 'info' },
          { label: 'v4.0', theme: 'positive' },
        ],
      },
    ],
  },
  {
    group: 'Events',
    icon: ({ size, color }: any) => <MIcon icon="transform" size={size} color={color} />,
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
    icon: ({ size, color }: any) => <MIcon icon="view-compact" size={size} color={color} />,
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
