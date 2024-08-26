import React, { useState } from 'react';
import { DropdownSelector, DropdownSelectorOption } from '../..';
import { DropdownSelectorOptionObject, DropdownSelectorProps } from '../../types';

export default {
  title: 'Forms/Dropdown/Variants/Main', // Títol per a la variant 'main'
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
  },
};

export const _Main = ({ ...args }: DropdownSelectorProps) => {
  const [value, setValue] = useState<DropdownSelectorOptionObject[]>([]);

  const onSelectHandler = (value) => {
    setValue(value);
  };

  return (
    <div>
      <DropdownSelector {...args} value={value} onSelect={onSelectHandler}>
        <DropdownSelectorOption value="en_EN" closedDisplayValue="EN">
          English
        </DropdownSelectorOption>
        <DropdownSelectorOption value="fr_FR" closedDisplayValue="FR">
          French
        </DropdownSelectorOption>
        <DropdownSelectorOption value="de_DE" closedDisplayValue="DE">
          German
        </DropdownSelectorOption>
      </DropdownSelector>
    </div>
  );
};
