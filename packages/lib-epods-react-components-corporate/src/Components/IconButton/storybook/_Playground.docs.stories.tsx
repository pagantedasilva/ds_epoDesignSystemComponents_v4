import React from 'react';
import { IconButton } from '..';
import { IconButtonExtendedProps } from '../types';
import { argTypes } from './config/argTypes';

export default {
  title: 'Basics/IconButton',
  component: IconButton,
  argTypes: argTypes,
  args: {
    story: 'prod',
  },
};

export const PlaygroundLite = ({ icon = 'mode_edit', ...args }: IconButtonExtendedProps) => (
  <div className="p-m">
    <IconButton icon={icon} {...args} />
  </div>
);
