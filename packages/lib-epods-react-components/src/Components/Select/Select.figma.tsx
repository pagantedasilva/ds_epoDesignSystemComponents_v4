/**
 * Figma Code Connect mapping for Select component
 *
 * Connected to: UI-kit-v4 Select component variants
 * - Default + Autocomplete (combo preset)
 * - Multiselect + Checkboxes + Counter (multi preset)
 * - Multiselect + Autocomplete + Tags (multi-tags preset)
 *
 * | prop         | comment                                                                   |
 * |--------------|---------------------------------------------------------------------------|
 * | error (state)| Not represented in Figma, so it's not included as a prop.                 |
 */

import figma from '@figma/code-connect';
import React from 'react';
import { Select } from './index';

// Select/Default+autocomplete (combo preset)
figma.connect(Select, 'https://www.figma.com/design/KRK4WtwAS1NDOnHg1E3wU4/UI-kit-v4?node-id=327-484390', {
  imports: ["import { Select } from '@epo/epods-react-components/lib/Components/Select'"],
  props: {
    size: figma.enum('size', {
      mini: 'default',
      compact: 'compact',
      default: 'large',
    }),
    clearable: figma.boolean('isClearable'),
    startOpen: figma.boolean('isOpen'),
    state: figma.enum('Select.state', {
      default: 'default',
      hover: 'hover',
      focused: 'focused',
      disabled: 'disabled',
      readonly: 'read-only',
    }),
    hasIconLeft: figma.string('Select.hasIconLeft'),
    placeholderContent: figma.string('Selection.placeholderContent'),
  },
  example: ({ size, clearable, startOpen, state, hasIconLeft, placeholderContent }) => (
    <Select
      size={size}
      preset="combo"
      options={[
        { id: 1, label: 'Option 1' },
        { id: 2, label: 'Option 2' },
        { id: 3, label: 'Option 3' },
      ]}
      placeholder={placeholderContent}
      searchable={true}
      clearable={clearable}
      startOpen={startOpen}
      readOnly={state === 'read-only'}
      disabled={state === 'disabled'}
      icon={hasIconLeft}
    />
  ),
});

// Select/Multiselect + checkboxes + Counter (multi preset)
figma.connect(Select, 'https://www.figma.com/design/KRK4WtwAS1NDOnHg1E3wU4/UI-kit-v4?node-id=327-484389', {
  imports: ["import { Select } from '@epo/epods-react-components/lib/Components/Select'"],
  props: {
    size: figma.enum('size', {
      mini: 'default',
      compact: 'compact',
      default: 'large',
    }),
    clearable: figma.boolean('isClearable'),
    startOpen: figma.boolean('isOpen'),
    state: figma.enum('Select.state', {
      default: 'default',
      hover: 'hover',
      focused: 'focused',
      disabled: 'disabled',
      readonly: 'read-only',
    }),
    hasIconLeft: figma.string('Select.hasIconLeft'),
    placeholderContent: figma.string('Selection.placeholderContent'),
  },
  example: ({ size, clearable, startOpen, state, hasIconLeft, placeholderContent }) => (
    <Select
      size={size}
      preset="multi"
      multi={true}
      options={[
        { id: 1, label: 'Option 1' },
        { id: 2, label: 'Option 2' },
        { id: 3, label: 'Option 3' },
      ]}
      placeholder={placeholderContent}
      closeOnSelect={false}
      clearable={clearable}
      startOpen={startOpen}
      textMultiSummary="items selected"
      readOnly={state === 'read-only'}
      disabled={state === 'disabled'}
      icon={hasIconLeft}
    />
  ),
});

// Select/Multiselect + Autocomplete + Tags (multi-tags preset)
figma.connect(Select, 'https://www.figma.com/design/KRK4WtwAS1NDOnHg1E3wU4/UI-kit-v4?node-id=327-484388', {
  imports: ["import { Select } from '@epo/epods-react-components/lib/Components/Select'"],
  props: {
    size: figma.enum('size', {
      mini: 'default',
      compact: 'compact',
      default: 'large',
    }),
    clearable: figma.boolean('isClearable'),
    startOpen: figma.boolean('isOpen'),
    state: figma.enum('Select.state', {
      default: 'default',
      hover: 'hover',
      focused: 'focused',
      disabled: 'disabled',
      readonly: 'read-only',
    }),
    hasIconLeft: figma.string('Select.hasIconLeft'),
    placeholderContent: figma.string('Selection.placeholderContent'),
  },
  example: ({ size, clearable, startOpen, state, hasIconLeft, placeholderContent }) => (
    <Select
      size={size}
      preset="multi-tags"
      multi={true}
      options={[
        { id: 1, label: 'Option 1' },
        { id: 2, label: 'Option 2' },
        { id: 3, label: 'Option 3' },
      ]}
      placeholder={placeholderContent}
      searchable={true}
      closeOnSelect={false}
      clearable={clearable}
      startOpen={startOpen}
      readOnly={state === 'read-only'}
      disabled={state === 'disabled'}
      icon={hasIconLeft}
    />
  ),
});
