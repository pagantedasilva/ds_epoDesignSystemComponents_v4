/**
 * Figma Code Connect mapping for Button component
 *
 * Connected to: UI-kit-v4 Button component
 * Figma URL: https://www.figma.com/design/KRK4WtwAS1NDOnHg1E3wU4/UI-kit-v4?node-id=395-11428&t=C26OyOVYCOBPPGHv-0
 *
 * | prop       | comment                                                          |
 * |------------|------------------------------------------------------------------|
 * | large      | Missing in Figma but is present in code.                         |
 * | shape      | Missing in Figma but is present in code.                         |
 * | hasCounter | Exists in Figma but not in code type definitions.                |
 * | isFocused  | Exists in Figma but not in code type definitions.                |
 */

import React from 'react';
import { figma } from '@figma/code-connect';
import { Button } from './index';

figma.connect(
  Button,
  'https://www.figma.com/design/KRK4WtwAS1NDOnHg1E3wU4/UI-kit-v4?node-id=395-11428&t=C26OyOVYCOBPPGHv-0',
  {
    imports: ["import { Button } from '@epo/epods-react-components/lib/Components/Button'"],
    props: {
      theme: figma.enum('type', {
        primary: 'primary',
        secondary: 'secondary',
        tertiary: 'tertiary',
        'tertiary-phantom': 'tertiary-phantom',
        toggle: 'toggle',
        'toggle-phantom': 'toggle-phantom',
      }),
      size: figma.enum('size', {
        mini: 'mini',
        compact: 'compact',
        default: 'default',
      }),
      disabled: figma.enum('state', {
        disabled: true,
        default: false,
        hover: false,
        active: false,
      }),
      hideLabel: figma.boolean('isIconOnly'),
      iconBefore: figma.string('hasIconLeft.Icon'),
      iconAfter: figma.string('hasIconRight.Icon'),
      children: figma.string('hasText.text'),
    },
    example: ({ theme, size, disabled, hideLabel, iconBefore, iconAfter, children }) => {
      return (
        <Button
          theme={theme}
          size={size}
          disabled={disabled}
          hideLabel={hideLabel}
          iconBefore={iconBefore}
          iconAfter={iconAfter}
        >
          {children}
        </Button>
      );
    },
  }
);
