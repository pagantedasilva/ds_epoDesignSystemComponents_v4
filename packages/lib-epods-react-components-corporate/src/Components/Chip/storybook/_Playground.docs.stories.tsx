import React from 'react';
import { Chip, ChipProps } from '..';
import { argTypes } from './config/argTypes';
export default {
  title: 'Information/Chip',
  component: Chip,
  //argTypes: argTypes,
};

export const Playground = ({ children = 'EPC 2023 April', theme, ...args }: ChipProps) => {
  return (
    <div className="p-m">
      <Chip theme={theme} {...args}>
        {children}
      </Chip>
    </div>
  );
};
