/**
 * Figma Code Connect mapping for Link component
 *
 * Connected to: UI-kit-v4 Link component
 * Figma URL: https://www.figma.com/design/KRK4WtwAS1NDOnHg1E3wU4/UI-kit-v4?node-id=569-1583
 */

import React from 'react';
import { figma } from '@figma/code-connect';
import { Link } from './index';
import { MIcon } from '../Icon/index';

figma.connect(Link, 'https://www.figma.com/design/KRK4WtwAS1NDOnHg1E3wU4/UI-kit-v4?node-id=569-1583', {
  imports: [
    "import { Link } from '@epo/epods-react-components/lib/Components/Link'",
    "import { MIcon } from '@epo/epods-react-components/lib/Components/Icon'",
  ],
  props: {
    size: figma.enum('size', {
      mini: 'mini',
      compact: 'compact',
      default: 'default',
    }),
    disabled: figma.enum('state', {
      disabled: true,
    }),
    children: figma.string('text'),
    iconBefore: figma.boolean('hasIconLeft', {
      true: figma.nestedProps('IconLeft', {
        size: figma.enum('size', {
          XS: 'x-small',
          S: 'small',
          M: 'medium',
          L: 'large',
          XL: 'x-large',
        }),
        icon: figma.instance('Icon'),
      }),
      false: undefined,
    }),
    iconAfter: figma.boolean('hasIconRight', {
      true: figma.nestedProps('IconRight', {
        size: figma.enum('size', {
          XS: 'x-small',
          S: 'small',
          M: 'medium',
          L: 'large',
          XL: 'x-large',
        }),
        icon: figma.instance('Icon'),
      }),
      false: undefined,
    }),
  },
  example: ({ size, disabled, children, iconBefore, iconAfter }) => {
    const leftIcon = iconBefore ? <MIcon size={iconBefore.size} icon={iconBefore.icon} /> : undefined;
    const rightIcon = iconAfter ? <MIcon size={iconAfter.size} icon={iconAfter.icon} /> : undefined;

    return (
      <Link size={size} disabled={disabled} href="#" iconBefore={leftIcon} iconAfter={rightIcon}>
        {children}
      </Link>
    );
  },
});
