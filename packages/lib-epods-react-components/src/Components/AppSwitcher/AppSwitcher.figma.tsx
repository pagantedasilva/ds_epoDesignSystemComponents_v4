/**
 * Figma Code Connect mapping for AppSwitcher component
 *
 * Connected to: UI-kit-v4 AppSwitcher component
 * Figma URL: https://www.figma.com/design/KRK4WtwAS1NDOnHg1E3wU4/UI-kit-v4?node-id=7860-123784&t=C26OyOVYCOBPPGHv-0
 *
 * | prop         | comment                                                             |
 * |--------------|---------------------------------------------------------------------|
 * | applications | Prop is not mapped from Figma properties.                           |
 */

import React from 'react';
import { figma } from '@figma/code-connect';
import { AppSwitcher } from './index';

figma.connect(
  AppSwitcher,
  'https://www.figma.com/design/KRK4WtwAS1NDOnHg1E3wU4/UI-kit-v4?node-id=7860-123784&t=C26OyOVYCOBPPGHv-0',
  {
    imports: ["import { AppSwitcher } from '@epo/epods-react-components/lib/Components/AppSwitcher'"],
    props: {},
    example: ({}) => {
      const data = [
        {
          id: 1,
          label: 'Search',
          icon: 'search',
          iconSource: 'ICON' as const,
          url: '/search',
          target: 'self' as const,
        },
        {
          id: 2,
          label: 'Register',
          icon: 'description',
          iconSource: 'ICON' as const,
          url: '/register',
          target: 'self' as const,
        },
        {
          id: 3,
          label: 'My Work',
          icon: 'work',
          iconSource: 'ICON' as const,
          url: '/my-work',
          target: 'self' as const,
        },
        {
          id: 4,
          label: 'Analytics',
          icon: 'analytics',
          iconSource: 'ICON' as const,
          url: '/analytics',
          target: 'blank' as const,
        },
      ];

      return <AppSwitcher applications={data} />;
    },
  }
);
