/**
 * Figma Code Connect mapping for Textarea component
 *
 * Connected to: UI-kit-v4 Textarea component
 * Figma URL: https://www.figma.com/design/KRK4WtwAS1NDOnHg1E3wU4/UI-kit-v4?node-id=3253-55117&t=C26OyOVYCOBPPGHv-0
 *
 * Note: Use FormControl wrapper for label and hint as they are not part of Textarea in Figma, but are available in code base.
 * Because of this, we are unable to showcase label and hint in the example.
 *
 * | prop      | comment                                                                      |
 * |-----------|------------------------------------------------------------------------------|
 * | large     | Missing in Figma but is present in code.                                     |
 * | clearable | Missing in Figma but is present in code.                                     |
 * | disabled  | Missing in Figma but is present in code.                                     |
 * | readOnly  | Missing in Figma but is present in code.                                     |
 * | resizable | Controls manual resize handle (gripper icon).                                |
 */

import React from 'react';
import { figma } from '@figma/code-connect';
import { Textarea } from './index';

figma.connect(
  Textarea,
  'https://www.figma.com/design/KRK4WtwAS1NDOnHg1E3wU4/UI-kit-v4?node-id=3253-55117&t=C26OyOVYCOBPPGHv-0',
  {
    imports: ["import { Textarea } from '@epo/epods-react-components/lib/Components/Textarea'"],
    props: {
      placeholder: figma.string('Text.placeholderContent'),
      size: figma.enum('size', {
        mini: 'mini',
        compact: 'compact',
        default: 'default',
      }),
      validation: figma.enum('validation', {
        success: 'success',
        error: 'error',
        warning: 'warning',
      }),
      resizable: figma.enum('Area.resideMethod', {
        manual: 'manual',
        automatic: 'automatic',
      }),
    },
    example: ({ size, validation, placeholder, resizable }) => {
      return (
        <Textarea
          size={size}
          placeholder={placeholder}
          error={validation === 'error'}
          positive={validation === 'success'}
          warning={validation === 'warning'}
          resizable={resizable === 'manual'}
        />
      );
    },
  }
);
