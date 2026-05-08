/**
 * Figma Code Connect mapping for Radio component
 *
 * Connected to: UI-kit-v4 RadioButton component
 * Figma URL: https://www.figma.com/design/KRK4WtwAS1NDOnHg1E3wU4/UI-kit-v4?node-id=622-77431&t=C26OyOVYCOBPPGHv-0
 *
 * | prop            | comment                                          |
 * |-----------------|--------------------------------------------------|
 * | large (size)    | Missing in Figma but is present in code.         |
 * | error           | Missing in Figma but is present in code.         |
 * | align           | Missing in Figma but is present in code.         |
 * | textDisplayMode | Missing in Figma but is present in code.         |
 */

import React from 'react';
import { figma } from '@figma/code-connect';
import { Radio } from './index';

figma.connect(
  Radio,
  'https://www.figma.com/design/KRK4WtwAS1NDOnHg1E3wU4/UI-kit-v4?node-id=622-77431&t=C26OyOVYCOBPPGHv-0',
  {
    imports: ["import { Radio } from '@epo/epods-react-components/lib/Components/Radio'"],
    props: {
      state: figma.enum('state', {
        default: 'default',
        hover: 'hover',
        selected: 'selected',
        'disabled-default': 'disabled-default',
        'disabled-selected': 'disabled-selected',
        'disabled-hover': 'disabled-hover',
      }),
      size: figma.enum('size', {
        mini: 'mini',
        compact: 'compact',
        default: 'default',
      }),
      children: figma.boolean('hasLabel', {
        true: figma.string('Captions.label'),
        false: undefined,
      }),
      description: figma.boolean('hasHint', {
        true: figma.string('Captions.hint'),
        false: undefined,
      }),
    },
    example: ({ state, size, children, description }) => {
      // Map Figma state to code props
      const checked = state === 'selected' || state === 'disabled-selected';
      const disabled = state?.startsWith('disabled');

      return (
        <Radio checked={checked} disabled={disabled} size={size} description={children ?? description}>
          {children}
        </Radio>
      );
    },
  }
);
