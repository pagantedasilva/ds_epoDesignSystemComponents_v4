import React from 'react';
import { Badge, BadgeProps } from '..';
import { argTypes } from './config/argTypes';
export default {
  title: 'Information/Badge',
  component: Badge,
  //argTypes: argTypes,
};

export const Playground = ({ children = 'EPC 2023 April', theme, ...args }: BadgeProps) => {
  return (
    <div className="p-m">
      <Badge theme={theme} {...args}>
        {children}
      </Badge>
    </div>
  );
};
