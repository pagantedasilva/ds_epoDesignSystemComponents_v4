/**
 * Figma Code Connect mapping for Tooltip component
 *
 * Connected to: UI-kit-v4 Tooltip component
 * Figma URL: https://www.figma.com/design/KRK4WtwAS1NDOnHg1E3wU4/UI-kit-v4?node-id=19797-32399&t=C26OyOVYCOBPPGHv-0
 *
 * | prop                  | comment                                                                                           |
 * |-----------------------|---------------------------------------------------------------------------------------------------|
 * | content               | Missing in Figma but is present in code.                                                          |
 * | size                  | Missing in Figma but is present in code.                                                          |
 * | iconBefore, iconAfter | Missing in Figma but are present in code.                                                         |
 * | children              | Trigger element is not possible to be taken from Figma since it is variable and not consistent.   |
 */

import React from 'react';
import { figma } from '@figma/code-connect';
import { Tooltip } from './index';

figma.connect(
  Tooltip,
  'https://www.figma.com/design/KRK4WtwAS1NDOnHg1E3wU4/UI-kit-v4?node-id=19797-32399&t=C26OyOVYCOBPPGHv-0',
  {
    imports: ["import { Tooltip } from '@epo/epods-react-components/lib/Components/Tooltip'"],
    props: {
      position: figma.enum('position', {
        top: 'top',
        bottom: 'bottom',
        left: 'left',
        right: 'right',
      }),
    },
    example: ({ position }) => {
      return (
        <Tooltip placement={position}>
          <span>Hover me</span>
        </Tooltip>
      );
    },
  }
);
