import React from 'react';
import { Button } from '..';
import { ButtonProps } from '../types';
import { argTypes } from './config/argTypes';

export default {
  title: 'Basics/Button',
  component: Button,
  argTypes: argTypes,
  args: {
    story: 'prod',
  },
};

export const PlaygroundLite = ({ children, ...args }: ButtonProps) => (
  <div className="p-m">
    <Button {...args}>{children}</Button>
  </div>
);
