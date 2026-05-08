/**
 * Figma Code Connect mapping for Toggle component
 *
 * Connected to: UI-kit-v4 Toggle component
 *
 * Note: Toggle is a switch/toggle button component (on/off state)
 *
 * | prop     | comment                                                          |
 * |----------|------------------------------------------------------------------|
 * | error    | Missing in Figma but is present in code.                         |
 * | large    | Missing in Figma but is present in code.                         |
 * | children | Label prop is missing in Figma, using static string for example. |
 */

import React from 'react';
import { figma } from '@figma/code-connect';
import { Toggle } from './index';

figma.connect(
  Toggle,
  'https://www.figma.com/design/KRK4WtwAS1NDOnHg1E3wU4/UI-kit-v4?node-id=9566-62287&t=C26OyOVYCOBPPGHv-0',
  {
    imports: ["import { Toggle } from '@epo/epods-react-components/lib/Components/Toggle'"],
    props: {
      disabled: figma.enum('state', {
        disabled: true,
      }),
      labelPlacement: figma.enum('labelPosition', {
        right: 'right',
        left: 'left',
      }),
      toggleSize: figma.enum('size', {
        mini: 'mini',
        compact: 'compact',
        default: 'default',
      }),
      checked: figma.boolean('ToggleButton.isEnabled'),
      children: figma.boolean('hasLabel', {
        true: 'Label',
        false: undefined,
      }),
    },
    example: ({ toggleSize, labelPlacement, checked, disabled, children }) => {
      return (
        <Toggle toggleSize={toggleSize} labelPlacement={labelPlacement} checked={checked} disabled={disabled}>
          {children}
        </Toggle>
      );
    },
  }
);
