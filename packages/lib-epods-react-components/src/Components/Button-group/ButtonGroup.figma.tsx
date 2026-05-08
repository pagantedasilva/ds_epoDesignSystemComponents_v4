/**
 * Figma Code Connect mapping for ButtonGroup component
 *
 * Connected to: UI-kit-v4 ButtonGroup component
 * Figma URL: https://www.figma.com/design/KRK4WtwAS1NDOnHg1E3wU4/UI-kit-v4?node-id=191-36708&t=C26OyOVYCOBPPGHv-0
 *
 * Note: ButtonGroup applies theme and size to all Button children automatically.
 * Individual Button components can have their own props (iconBefore, disabled, isSelected, etc.) which are mapped in Button.figma.tsx and will override or extend ButtonGroup props.
 *
 * | prop        | comment                                          |
 * |-------------|--------------------------------------------------|
 * | hideLabel   | Missing in Figma but present in code.            |
 * | orientation | Missing in Figma but present in code.            |
 */

import React from 'react';
import { figma } from '@figma/code-connect';
import { ButtonGroup } from './index';

figma.connect(
  ButtonGroup,
  'https://www.figma.com/design/KRK4WtwAS1NDOnHg1E3wU4/UI-kit-v4?node-id=191-36708&t=C26OyOVYCOBPPGHv-0',
  {
    imports: ["import { ButtonGroup } from '@epo/epods-react-components/lib/Components/Button-group'"],
    props: {
      theme: figma.enum('type', {
        primary: 'primary',
        secondary: 'secondary',
        tertiary: 'tertiary',
        toggle: 'toggle',
      }),
      size: figma.enum('size', {
        mini: 'mini',
        compact: 'compact',
        default: 'default',
      }),
      children: figma.children('*'),
    },
    example: ({ theme, size, children }) => {
      return (
        <ButtonGroup theme={theme} size={size}>
          {children}
        </ButtonGroup>
      );
    },
  }
);
