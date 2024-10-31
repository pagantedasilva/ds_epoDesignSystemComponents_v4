import React, { useState } from 'react';
import { DropdownSelector, DropdownSelectorOption } from '../..';
import { DropdownSelectorOptionObject, DropdownSelectorProps } from '../../types';

export default {
  // title: 'Forms/Dropdown/Variants/Secondary',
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
      defaultValue: 'secondary',
      control: {
        type: 'select',
        options: ['main', 'secondary'],
      },
      table: {
        defaultValue: { summary: 'secondary' },
      },
    },
  },
};

export const _Secondary = ({ ...args }: DropdownSelectorProps) => {
  const [value, setValue] = useState<DropdownSelectorOptionObject[]>([]);

  const onSelectHandler = (value) => {
    setValue(value);
  };

  return (
    <div>
      <DropdownSelector {...args} value={value} onSelect={onSelectHandler}>
        <DropdownSelectorOption value="1">Option 1</DropdownSelectorOption>
        <DropdownSelectorOption closedDisplayValue="Opt 1">Option 2</DropdownSelectorOption>
        <DropdownSelectorOption>Option 3</DropdownSelectorOption>
        <DropdownSelectorOption selected>Option 4</DropdownSelectorOption>
      </DropdownSelector>
    </div>
  );
};
