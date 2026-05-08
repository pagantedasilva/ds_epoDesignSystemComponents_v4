/**
 * Figma Code Connect mapping for TreeView component
 *
 * Connected to: UI-kit-v4 TreeView component
 * Figma URL: https://www.figma.com/design/KRK4WtwAS1NDOnHg1E3wU4/UI-kit-v4?node-id=12967-204519&t=C26OyOVYCOBPPGHv-0
 *
 * | prop           | comment                                                                                                                                                                                                                |
 * |----------------|------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
 * | showChevrons   | Missing in Figma but is present in code. In Figma we have separate TreeItem subcomponent which has a prop called isGroup and when set to false, it would not show chevron in the beginning of it.                     |
 * | showIcons      | Missing in Figma but is present in code. In Figma we have separate TreeItem subcomponent which has a prop called hasIcon and when set to false, it would not show icon in the beginning of it.                         |
 * | showCheckboxes | Missing in Figma but is present in code. In Figma we have separate TreeItem subcomponent which has a prop called hasCheckbox and when set to false, it would not show checkbox in the beginning of it.                 |
 * | showExtraInfo  | Missing in Figma but is present in code. In Figma we have separate TreeItem subcomponent which has a prop called hasMoreInfo and when set to false, it would not show extra info in the beginning of it.               |
 * | indentation    | Missing in Figma but is present in code. In Figma we have is2ndLevel and is3rdLevel boolean props which are handling indentations.                                                                                     |
 */

import React from 'react';
import { figma } from '@figma/code-connect';
import { TreeView, flattenTree } from './index';

figma.connect(
  TreeView,
  'https://www.figma.com/design/KRK4WtwAS1NDOnHg1E3wU4/UI-kit-v4?node-id=12967-204519&t=C26OyOVYCOBPPGHv-0',
  {
    imports: ["import { TreeView, flattenTree } from '@epo/epods-react-components/lib/Components/Treeview'"],
    props: {
      size: figma.enum('size', {
        compact: 'compact',
        default: 'default',
      }),
    },
    example: ({ size }) => {
      const data = flattenTree({
        name: '',
        children: [
          {
            icon: 'folder',
            name: 'Folder 1',
            id: '1',
            children: [
              { icon: 'description', name: 'Item 1.1', id: '1.1' },
              { icon: 'description', name: 'Item 1.2', id: '1.2' },
            ],
          },
          {
            icon: 'folder',
            name: 'Folder 2',
            id: '2',
            children: [{ icon: 'description', name: 'Item 2.1', id: '2.1' }],
          },
        ],
      });

      return <TreeView size={size} data={data} nodeRenderer={() => {}} />;
    },
  }
);
