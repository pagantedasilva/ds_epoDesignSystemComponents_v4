/**
 * Figma Code Connect mapping for SidebarItem component
 *
 * Connected to: UI-kit-v4 SidebarItem component
 * Figma URL: https://www.figma.com/design/KRK4WtwAS1NDOnHg1E3wU4/UI-kit-v4?node-id=4145-157286
 */

import figma from '@figma/code-connect';
import React from 'react';
import { SidebarItem } from './index';

figma.connect(SidebarItem, 'https://www.figma.com/design/KRK4WtwAS1NDOnHg1E3wU4/UI-kit-v4?node-id=4145-157286', {
  imports: ["import { SidebarItem } from '@epo/epods-react-components/lib/Components/Sidebar'"],
  props: {
    type: figma.enum('type', {
      simple: 'simple',
      submenu: 'submenu',
    }),
    size: figma.enum('size', {
      mini: 'mini',
      compact: 'compact',
      default: 'default',
    }),
    state: figma.enum('state', {
      default: 'default',
      hover: 'hover',
      active: 'active',
      disabled: 'disabled',
    }),
    isExpanded: figma.boolean('isExpanded'),
    hasSubItems: figma.boolean('hasSubMenu'),
    children: figma.children('*'),
  },
  example: ({ state, isExpanded, hasSubItems, children }) => {
    const isDisabled = state === 'disabled';
    const isActive = state === 'active';

    return (
      <SidebarItem disabled={isDisabled} isExpanded={isExpanded} isActive={isActive} hasSubitems={hasSubItems}>
        {children}
      </SidebarItem>
    );
  },
});
