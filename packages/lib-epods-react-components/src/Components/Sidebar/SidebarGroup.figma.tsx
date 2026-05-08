/**
 * Figma Code Connect mapping for SidebarGroup component
 *
 * Connected to: UI-kit-v4 SidebarGroup component
 * Figma URL: https://www.figma.com/design/KRK4WtwAS1NDOnHg1E3wU4/UI-kit-v4?node-id=4145-159020
 */

import figma from '@figma/code-connect';
import React from 'react';
import { SidebarGroup } from './index';

figma.connect(SidebarGroup, 'https://www.figma.com/design/KRK4WtwAS1NDOnHg1E3wU4/UI-kit-v4?node-id=4145-159020', {
  imports: ["import { SidebarGroup } from '@epo/epods-react-components/lib/Components/Sidebar'"],
  props: {
    size: figma.enum('size', {
      mini: 'mini',
      compact: 'compact',
      default: 'default',
    }),
    children: figma.children('*'),
  },
  example: ({ children }) => {
    return <SidebarGroup aria-label="Group label">{children}</SidebarGroup>;
  },
});
