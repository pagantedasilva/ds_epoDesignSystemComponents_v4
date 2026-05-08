/**
 * Figma Code Connect mapping for Datepicker component
 *
 * Connected to: UI-kit-v4 Datepicker component
 * Figma URL: https://www.figma.com/design/KRK4WtwAS1NDOnHg1E3wU4/UI-kit-v4?node-id=2842-20159&t=C26OyOVYCOBPPGHv-0
 *
 * Note: Datepicker is a calendar input component that supports single date or date range selection.
 * Note: Hint message is not present in Figma as a separate component but is available in code base. Because of it, we are unable to showcase hint.
 *
 * | prop         | comment                                                                                                                                                                                                                                                      |
 * |--------------|--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
 * | positive     | Missing in Figma but is present in code.                                                                                                                                                                                                                     |
 * | error        | Missing in Figma but is present in code.                                                                                                                                                                                                                     |
 * | warning      | Missing in Figma but is present in code.                                                                                                                                                                                                                     |                                                                                                                   |
 * | overrides    | Missing in Figma but is present in code. However, we cannot map it to any specific Figma prop since it is used for customizing styles and props of all internal subcomponents of Datepicker and there is no way of distinguishing those subcomponents in Figma. |
 * | iconPosition | Missing in Figma but is present in code.                                                                                                                                                                                                                     |
 */

import React from 'react';
import { figma } from '@figma/code-connect';
import { Datepicker } from './index';

figma.connect(
  Datepicker,
  'https://www.figma.com/design/KRK4WtwAS1NDOnHg1E3wU4/UI-kit-v4?node-id=2842-20159&t=C26OyOVYCOBPPGHv-0',
  {
    imports: ["import { Datepicker } from '@epo/epods-react-components/lib/Components/Datepicker'"],
    props: {
      state: figma.enum('InputCore.state', { disabled: 'disabled', readOnly: 'read-only' }),
      hasIconLeft: figma.boolean('InputCore.hasIconLeft'),
      iconLeft: figma.string('InputCore.Icon.Icon'),
      placeholder: figma.string('Text.placeholderContent'),
      clearable: figma.boolean('InputCore.isClearable'),
      size: figma.enum('size', {
        mini: 'mini',
        compact: 'compact',
        default: 'default',
        large: 'large',
      }),
      type: 'text',
      range: figma.boolean('isRange'),
    },
    example: ({ state, hasIconLeft, iconLeft, placeholder, clearable, size, type, range }) => {
      return (
        <Datepicker
          overrides={{
            Input: {
              props: {
                type: type,
              },
            },
          }}
          placeholder={placeholder}
          disabled={state === 'disabled'}
          readOnly={state === 'read-only'}
          range={range}
          password={type === 'password'}
          size={size}
          clearable={clearable}
          icon={(hasIconLeft && iconLeft) || undefined}
        />
      );
    },
  }
);
