/**
 * Figma Code Connect mapping for Popover component
 *
 * Connected to: UI-kit-v4 Popover component
 * Figma URL: https://www.figma.com/design/KRK4WtwAS1NDOnHg1E3wU4/UI-kit-v4?node-id=19797-50415&t=k9ap8locmMiefNJ3-0
 *
 * Note: The Figma Popover component represents only the floating overlay content, not the trigger element.
 * The trigger is a separate element (Button, Link, etc.) that should be passed as children in code.
 * The `isOpen` state is runtime controlled.
 */

import React from 'react';
import { figma } from '@figma/code-connect';
import { Popover } from './index';

figma.connect(
  Popover,
  'https://www.figma.com/design/KRK4WtwAS1NDOnHg1E3wU4/UI-kit-v4?node-id=19797-50415&t=k9ap8locmMiefNJ3-0',
  {
    imports: ["import { Popover } from '@epo/epods-react-components/lib/Components/Popover'"],
    props: {
      size: figma.enum('size', {
        mini: 'mini',
        compact: 'compact',
        default: 'default',
      }),
      inverted: figma.boolean('isInverted'),
      placement: figma.enum('position', {
        top: 'top',
        right: 'right',
        bottom: 'bottom',
        left: 'left',
      }),
      content: figma.children('_PopoverContent'),
    },
    example: ({ size, inverted, placement, content }) => {
      return (
        <Popover size={size} inverted={inverted} placement={placement} isOpen={true} content={content}>
          <button>Example trigger element</button>
        </Popover>
      );
    },
  }
);
