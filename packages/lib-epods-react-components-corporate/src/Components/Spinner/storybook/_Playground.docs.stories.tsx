import React from 'react';

import { Spinner } from '..';

import { SpinnerProps } from '../types';
import { argTypes } from './config/argTypes';

export default {
  title: 'Information/Spinner',
  component: Spinner,
  argTypes: argTypes,
  args: {
    story: 'prod',
  },
};

export const PlaygroundLite = ({ ...args }: SpinnerProps) => (
  <div className="p-m">
    <Spinner {...args} />
  </div>
);
