/**
 * Figma Code Connect mapping for ContextMenu component
 *
 * Connected to: UI-kit-v4 ContextMenu component
 * Figma URL: https://www.figma.com/design/KRK4WtwAS1NDOnHg1E3wU4/UI-kit-v4?node-id=746-164705&t=C26OyOVYCOBPPGHv-0
 *
 * Note: ContextMenu requires useContextMenu hook to function.
 *
 * | prop         | comment                                          |
 * |--------------|--------------------------------------------------|
 * | large (size) | Exists in code but not in Figma.                 |
 */

import React from 'react';
import { figma } from '@figma/code-connect';
import { ContextMenu, ContextMenuItem } from './index';

figma.connect(
  ContextMenu,
  'https://www.figma.com/design/KRK4WtwAS1NDOnHg1E3wU4/UI-kit-v4?node-id=746-164705&t=C26OyOVYCOBPPGHv-0',
  {
    imports: ["import { ContextMenu, ContextMenuItem } from '@epo/epods-react-components/lib/Components/Contextmenu'"],
    props: {
      size: figma.enum('size', {
        mini: 'mini',
        compact: 'compact',
        default: 'default',
      }),
      children: figma.children('*'),
    },
    example: ({ size, children }) => {
      return (
        <ContextMenu size={size} anchorPoint={{ x: 0, y: 0 }} visible={true}>
          <ContextMenuItem>{children}</ContextMenuItem>
        </ContextMenu>
      );
    },
  }
);
