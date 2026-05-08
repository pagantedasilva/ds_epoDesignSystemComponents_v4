/**
 * Figma Code Connect mapping for Badge component
 *
 * Connected to: UI-kit-v4 Badge components
 * Figma URL Badge/Number: https://www.figma.com/design/KRK4WtwAS1NDOnHg1E3wU4/UI-kit-v4?node-id=228-24210&t=C26OyOVYCOBPPGHv-0
 * Figma URL Badge/Dot: https://www.figma.com/design/KRK4WtwAS1NDOnHg1E3wU4/UI-kit-v4?node-id=228-24209&t=C26OyOVYCOBPPGHv-0
 *
 * | prop          | comment                                          |
 * |---------------|--------------------------------------------------|
 * | mini (size)   | Missing in code but present in Figma.            |
 * | large (size)  | Missing in code but present in Figma.            |
 * | disabled      | Missing in Figma but present in code.            |
 */

import React from 'react';
import { figma } from '@figma/code-connect';
import { Badge } from './index';

// Badge/Number - classic badge with label/number content
figma.connect(
  Badge,
  'https://www.figma.com/design/KRK4WtwAS1NDOnHg1E3wU4/UI-kit-v4?node-id=228-24210&t=C26OyOVYCOBPPGHv-0',
  {
    imports: ["import { Badge } from '@epo/epods-react-components/lib/Components/Badge'"],
    props: {
      theme: figma.enum('colour', {
        green: 'green',
        red: 'red',
        blue: 'blue',
        grey: 'grey',
      }),
      size: figma.enum('size', {
        compact: 'compact',
        default: 'default',
      }),
      children: figma.string('content'),
    },
    example: ({ theme, size, children }) => {
      return (
        <Badge theme={theme} size={size} isNotification={false}>
          {children}
        </Badge>
      );
    },
  }
);

// Badge/Dot - notification badge (dot only, no label)
figma.connect(
  Badge,
  'https://www.figma.com/design/KRK4WtwAS1NDOnHg1E3wU4/UI-kit-v4?node-id=228-24209&t=C26OyOVYCOBPPGHv-0',
  {
    imports: ["import { Badge } from '@epo/epods-react-components/lib/Components/Badge'"],
    props: {
      size: figma.enum('size', {
        compact: 'compact',
        default: 'default',
      }),
    },
    example: ({ size }) => {
      return <Badge size={size} isNotification={true} />;
    },
  }
);
