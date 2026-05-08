/**
 * Figma Code Connect mapping for Input component
 *
 * Connected to: UI-kit-v4 Input component
 *
 * | prop         | comment                                                                                                                        |
 * |--------------|--------------------------------------------------------------------------------------------------------------------------------|
 * | positive     | Missing in Figma but is present in code.                                                                                       |
 * | error        | Missing in Figma but is present in code.                                                                                       |
 * | warning      | Missing in Figma but is present in code.                                                                                       |
 * | hint message | Not present in Figma as a separate component but is available in code base. Because of it, we are unable to showcase hint.    |
 * | color type   | In Figma it is called "Colour" but in code it is "color".                                                                      |
 */

import React from 'react';
import { figma } from '@figma/code-connect';
import { Input } from './index';

// Input/Text
figma.connect(Input, 'https://www.figma.com/design/KRK4WtwAS1NDOnHg1E3wU4/UI-kit-v4?node-id=329-542087', {
  imports: ["import { Input } from '@epo/epods-react-components/lib/Components/Input'"],
  props: {
    state: figma.enum('InputCore.state', { disabled: 'disabled', readOnly: 'read-only' }),
    hasIconLeft: figma.boolean('InputCore.hasIconLeft'),
    hasIconRight: figma.boolean('InputCore.hasIconRight'),
    iconLeft: figma.string('InputCore.Icon.Icon'),
    iconRight: figma.string('InputCore.IconRight.Icon'),
    placeholder: figma.string('Text.placeholderContent'),
    clearable: figma.boolean('InputCore.isClearable'),
    size: figma.enum('size', {
      mini: 'mini',
      compact: 'compact',
      default: 'default',
      large: 'large',
    }),
    type: 'text',
  },
  example: ({ type, size, placeholder, state, clearable, hasIconLeft, hasIconRight, iconLeft, iconRight }) => {
    return (
      <Input
        type={type}
        size={size}
        placeholder={placeholder}
        disabled={state === 'disabled'}
        readOnly={state === 'read-only'}
        clearable={clearable}
        iconBefore={hasIconLeft ? iconLeft : undefined}
        iconAfter={hasIconRight ? iconRight : undefined}
      />
    );
  },
});

// Input/Number
figma.connect(Input, 'https://www.figma.com/design/KRK4WtwAS1NDOnHg1E3wU4/UI-kit-v4?node-id=329-542613', {
  imports: ["import { Input } from '@epo/epods-react-components/lib/Components/Input'"],
  props: {
    state: figma.enum('InputCore.state', { disabled: 'disabled', readOnly: 'read-only' }),
    hasIconLeft: figma.boolean('InputCore.hasIconLeft'),
    hasIconRight: figma.boolean('InputCore.hasIconRight'),
    iconLeft: figma.string('InputCore.Icon.Icon'),
    iconRight: figma.string('InputCore.IconRight.Icon'),
    placeholder: figma.string('Text.placeholderContent'),
    clearable: figma.boolean('InputCore.isClearable'),
    size: figma.enum('size', {
      mini: 'mini',
      compact: 'compact',
      default: 'default',
      large: 'large',
    }),
    type: 'number',
  },
  example: ({ type, size, placeholder, state, clearable, hasIconLeft, hasIconRight, iconLeft, iconRight }) => {
    return (
      <Input
        type={type}
        size={size}
        placeholder={placeholder}
        disabled={state === 'disabled'}
        readOnly={state === 'read-only'}
        clearable={clearable}
        iconBefore={hasIconLeft ? iconLeft : undefined}
        iconAfter={hasIconRight ? iconRight : undefined}
      />
    );
  },
});

// Input/Search
figma.connect(Input, 'https://www.figma.com/design/KRK4WtwAS1NDOnHg1E3wU4/UI-kit-v4?node-id=329-542614', {
  imports: ["import { Input } from '@epo/epods-react-components/lib/Components/Input'"],
  props: {
    state: figma.enum('InputCore.state', { disabled: 'disabled', readOnly: 'read-only' }),
    hasIconLeft: figma.boolean('InputCore.hasIconLeft'),
    hasIconRight: figma.boolean('InputCore.hasIconRight'),
    iconLeft: figma.string('InputCore.Icon.Icon'),
    iconRight: figma.string('InputCore.IconRight.Icon'),
    placeholder: figma.string('Text.placeholderContent'),
    clearable: figma.boolean('InputCore.isClearable'),
    size: figma.enum('size', {
      mini: 'mini',
      compact: 'compact',
      default: 'default',
      large: 'large',
    }),
    type: 'search',
  },
  example: ({ type, size, placeholder, state, clearable, hasIconLeft, hasIconRight, iconLeft, iconRight }) => {
    return (
      <Input
        type={type}
        size={size}
        placeholder={placeholder}
        disabled={state === 'disabled'}
        readOnly={state === 'read-only'}
        clearable={clearable}
        iconBefore={hasIconLeft ? iconLeft : undefined}
        iconAfter={hasIconRight ? iconRight : undefined}
      />
    );
  },
});

// Input/Colour
figma.connect(Input, 'https://www.figma.com/design/KRK4WtwAS1NDOnHg1E3wU4/UI-kit-v4?node-id=329-542616', {
  imports: ["import { Input } from '@epo/epods-react-components/lib/Components/Input'"],
  props: {
    state: figma.enum('InputCore.state', { disabled: 'disabled', readOnly: 'read-only' }),
    hasIconLeft: figma.boolean('InputCore.hasIconLeft'),
    hasIconRight: figma.boolean('InputCore.hasIconRight'),
    iconLeft: figma.string('InputCore.Icon.Icon'),
    iconRight: figma.string('InputCore.IconRight.Icon'),
    placeholder: figma.string('Text.placeholderContent'),
    clearable: figma.boolean('InputCore.isClearable'),
    size: figma.enum('size', {
      mini: 'mini',
      compact: 'compact',
      default: 'default',
      large: 'large',
    }),
    type: 'color',
  },
  example: ({ type, size, placeholder, state, clearable, hasIconLeft, hasIconRight, iconLeft, iconRight }) => {
    return (
      <Input
        type={type}
        size={size}
        placeholder={placeholder}
        disabled={state === 'disabled'}
        readOnly={state === 'read-only'}
        clearable={clearable}
        iconBefore={hasIconLeft ? iconLeft : undefined}
        iconAfter={hasIconRight ? iconRight : undefined}
      />
    );
  },
});
