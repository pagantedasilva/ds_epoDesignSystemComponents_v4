import React from 'react';
import { ViewCompact } from '@epo/epods-svg-icons/lib/Icons/ViewCompact'; // patterns
import { ButtonGroupOverrides } from './DocsOverrides';

export const infoDescription = {
  name: 'FileUpload',
  version: 'v3.0.25',
  category: 'Form',
  type: 'Atomic component',
  based: 'PrimeReact',
  drupal: 'https://batavia.internal.epo.org/designsystemmaster/assets/form/checkbox',
  figma: 'https://www.figma.com/file/Nk3Qxy3Gwx0p167KLAL6gd/3.0-Checkbox',
  storybook:
    'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-docs/?path=/docs/checkbox--playground-lite',
  repository: 'ssh://git@bitbucket-p.internal.epo.org:7999/common/epo-designsystem-components.git',
  original: 'https://www.primefaces.org/primereact-v6/#/fileupload',
  usedby: [],
  uses: [],
  changelog: [{ type: 'RELEASE', version: '3.0.0', description: 'New major version released.' }],
  overridesID: <ButtonGroupOverrides />,
};

export const examplesJson = [
  {
    group: 'Patterns',
    icon: ({ size, color }: any) => <ViewCompact size={size} color={color} />,
    examples: [
      {
        title: 'Limit to one file',
        storyId: 'forms-fileupload-patterns--limit-to-one-file',
        cols: 'col-12',
        tags: [
          { label: 'Basic', theme: 'info' },
          { label: 'v2.0', theme: 'danger' },
          { label: 'v3.0', theme: 'positive' },
        ],
      },
      {
        title: 'Upload with error',
        storyId: 'forms-fileupload-patterns--upload-with-error',
        cols: 'col-12',
        tags: [
          { label: 'Basic', theme: 'info' },
          { label: 'v2.0', theme: 'danger' },
          { label: 'v3.0', theme: 'positive' },
        ],
      },
    ],
  },
  /*  {
    group: 'Behaviors',
    icon: ({ size, color }: any) => <ViewCompact size={size} color={color} />,
    examples: [
      {
        title: 'Clear method',
        storyId: 'forms-fileupload-behaviors--clear-method',
        cols: 'col-12',
        tags: [
          { label: 'Basic', theme: 'info' },
          { label: 'v2.0', theme: 'warning' },
          { label: 'v3.0', theme: 'positive' },
        ],
      },
    ],
  }, */
  {
    group: 'Variants',
    icon: ({ size, color }: any) => <ViewCompact size={size} color={color} />,
    examples: [
      {
        title: 'Custom clear',
        storyId: 'forms-fileupload-variants--custom-clear',
        cols: 'col-12',
        tags: [
          { label: 'Basic', theme: 'info' },
          { label: 'v2.0', theme: 'warning' },
          { label: 'v3.0', theme: 'positive' },
        ],
      },
    ],
  },
];
