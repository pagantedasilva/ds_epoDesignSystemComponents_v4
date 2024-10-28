import React from 'react';
import { DropdownSelectorOption } from '..';

export default {
  // title: 'Forms/Dropdown/Options',
  component: DropdownSelectorOption,
  argTypes: {
    children: {
      description: 'Content to be displayed as the option',
      control: { type: 'text' },
    },
    value: {
      description: 'Value associated with the option',
      control: { type: 'text' },
    },
    closedDisplayValue: {
      description: 'Closed display value of the option',
      control: { type: 'text' },
    },
    selected: {
      description: 'Whether the option should be selected by default',
      control: { type: 'boolean' },
    },
  },
};

export const _Options = (args) => (
  <div>
    <DropdownSelectorOption {...args} />
  </div>
);
