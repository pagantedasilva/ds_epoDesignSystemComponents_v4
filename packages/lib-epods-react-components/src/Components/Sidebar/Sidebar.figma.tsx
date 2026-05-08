/**
 * Figma Code Connect mapping for Sidebar component
 *
 * Connected to: UI-kit-v4 Sidebar component
 * Figma URL: https://www.figma.com/design/KRK4WtwAS1NDOnHg1E3wU4/UI-kit-v4?node-id=4573-12681
 *
 * | prop                      | comment                                                                                                          |
 * |---------------------------|------------------------------------------------------------------------------------------------------------------|
 * | large (size)              | Missing in Figma but is present in code.                                                                         |
 * | collapseButtonPlacement   | hasTopExpand and hasBottomExpand are pure Figma props but in code we have collapseButtonPlacement prop.         |
 */

import figma from '@figma/code-connect';
import React from 'react';
import { Sidebar } from './index';

figma.connect(Sidebar, 'https://www.figma.com/design/KRK4WtwAS1NDOnHg1E3wU4/UI-kit-v4?node-id=4573-12681', {
  imports: ["import { Sidebar } from '@epo/epods-react-components/lib/Components/Sidebar'"],
  props: {
    size: figma.enum('size', {
      mini: 'mini',
      compact: 'compact',
      default: 'default',
    }),
    state: figma.enum('state', {
      collapsed: 'collapsed',
      overlay: 'overlay',
      expanded: 'expanded',
    }),
    hasTopExpand: figma.boolean('hasTopExpand'),
    hasBottomExpand: figma.boolean('hasBottomExpand'),
    children: figma.children('*'),
  },
  example: ({ size, state, hasTopExpand, hasBottomExpand, children }) => {
    const collapseButtonPlacement = hasTopExpand === hasBottomExpand ? undefined : hasTopExpand ? 'top' : 'bottom';

    return (
      <Sidebar
        size={size}
        defaultIsCollapsed={state === 'collapsed'}
        asOverlay={state === 'overlay'}
        expandAsOverlay={state === 'overlay'}
        collapseButtonPlacement={collapseButtonPlacement}
        hideCollapseButton={!hasTopExpand && !hasBottomExpand}
      >
        {children}
      </Sidebar>
    );
  },
});
