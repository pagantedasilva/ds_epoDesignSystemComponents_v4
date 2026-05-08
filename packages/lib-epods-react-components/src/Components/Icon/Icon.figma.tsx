/**
 * Figma Code Connect mapping for Icon component
 *
 * Connected to: UI-kit-v4 Icon component
 * Figma URL: https://www.figma.com/design/KRK4WtwAS1NDOnHg1E3wU4/UI-kit-v4?node-id=375-77275&t=C26OyOVYCOBPPGHv-0
 *
 */

import React from 'react';
import { figma } from '@figma/code-connect';
import { MIcon } from './index';

figma.connect(MIcon, 'https://www.figma.com/design/KRK4WtwAS1NDOnHg1E3wU4/UI-kit-v4?node-id=368-77138', {
  imports: ["import { MIcon } from '@epo/epods-react-components/lib/Components/Icon'"],
  props: {
    size: figma.enum('size', {
      XS: 'x-small',
      S: 'small',
      M: 'medium',
      L: 'large',
      XL: 'x-large',
    }),
    icon: figma.string('Icon'),
  },
  example: ({ size, icon }) => {
    return <MIcon size={size} icon={icon} />;
  },
});
