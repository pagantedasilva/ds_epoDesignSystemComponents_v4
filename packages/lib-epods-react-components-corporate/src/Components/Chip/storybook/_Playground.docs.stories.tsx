import React from 'react';
import { ChipProps } from '../types';
import { Chip } from '../index';
import { argTypes } from './config/argTypes';

export default {
  title: 'Information/Chip',
  component: Chip,
  argTypes: argTypes,
};

export const Playground = ({ children, ...args }: ChipProps) => (
  <div className="p-m">
    <Chip {...args}>{children}</Chip>
  </div>
);
