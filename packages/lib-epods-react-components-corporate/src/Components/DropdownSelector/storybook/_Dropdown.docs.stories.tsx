import React, { useState } from 'react';
import { DropdownSelector, DropdownSelectorOption } from '..';
import { DropdownSelectorOptionObject, DropdownSelectorProps } from '../types';

export default {
  title: 'Forms/Dropdown',
  component: DropdownSelector,
  argTypes: {
    onSelect: {
      description: 'Callback function when an option is selected',
      table: {
        type: { summary: 'function' },
      },
      action: 'selected',
    },
    children: {
      description: 'Options to be rendered inside the dropdown',
      table: {
        type: { summary: 'DropdownSelectorOption' },
      },
      control: { type: 'none' },
    },
    variant: {
      description: 'Variant of the dropdown selector',
      defaultValue: 'main',
      control: {
        type: 'select',
        options: ['main', 'secondary'],
      },
      table: {
        defaultValue: { summary: 'main' },
      },
    },
    isCommon: {
      description: 'If true, applies the standard Dropdown component style.',
      defaultValue: 'false',
      control: {
        type: 'boolean',
      },
      table: {
        defaultValue: { summary: 'false' },
      },
    },
  },
};

export const _DropdownSelector = ({ ...args }: DropdownSelectorProps) => {
  const [value, setValue] = useState<DropdownSelectorOptionObject[]>([]);

  const onSelectHandler = (value) => {
    setValue(value);
  };

  return (
    <div
      style={{
        height: '400px',
      }}
    >
      <div style={{ width: '200px' }}>
        <DropdownSelector {...args} value={value} onSelect={onSelectHandler}>
          <DropdownSelectorOption value="1">Option 1</DropdownSelectorOption>
          <DropdownSelectorOption closedDisplayValue="Opt 2">Option 2</DropdownSelectorOption>
          <DropdownSelectorOption>Option 3</DropdownSelectorOption>
          <DropdownSelectorOption selected>Option 4</DropdownSelectorOption>
        </DropdownSelector>
      </div>
    </div>
  );
};
