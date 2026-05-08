/**
 * Figma Code Connect mapping for Checkbox component
 *
 * Connected to: UI-kit-v4 Checkbox component
 * Figma URL: https://www.figma.com/design/KRK4WtwAS1NDOnHg1E3wU4/UI-kit-v4?node-id=597-50937&t=C26OyOVYCOBPPGHv-0
 *
 * | prop            | comment                                          |
 * |-----------------|--------------------------------------------------|
 * | error           | Missing in Figma but is present in code.         |
 * | large (size)    | Missing in Figma but is present in code.         |
 * | labelPlacement  | Missing in Figma but is present in code.         |
 * | textDisplayMode | Missing in Figma but is present in code.         |
 */

import React from 'react';
import { figma } from '@figma/code-connect';
import { Checkbox } from './index';

figma.connect(
  Checkbox,
  'https://www.figma.com/design/KRK4WtwAS1NDOnHg1E3wU4/UI-kit-v4?node-id=597-50937&t=C26OyOVYCOBPPGHv-0',
  {
    imports: ["import { Checkbox } from '@epo/epods-react-components/lib/Components/Checkbox'"],
    props: {
      checked: figma.enum('state', {
        checked: true,
        'disabled-checked': true,
      }),
      isIndeterminate: figma.enum('state', {
        mixed: true,
        'disabled-mixed': true,
      }),
      disabled: figma.enum('state', {
        'disabled-unchecked': true,
        'disabled-hover': true,
        'disabled-checked': true,
        'disabled-mixed': true,
      }),
      checkboxSize: figma.enum('CheckboxSizer.size', {
        mini: 'mini',
        compact: 'compact',
        default: 'default',
      }),
      description: figma.boolean('hasHint', {
        true: figma.string('hint'),
        false: undefined,
      }),
      children: figma.boolean('hasLabel', {
        true: figma.string('label'),
        false: undefined,
      }),
    },
    example: ({ checked, isIndeterminate, disabled, checkboxSize, children, description }) => {
      return (
        <Checkbox
          checked={checked}
          isIndeterminate={isIndeterminate}
          disabled={disabled}
          checkboxSize={checkboxSize}
          description={description}
        >
          {children}
        </Checkbox>
      );
    },
  }
);
