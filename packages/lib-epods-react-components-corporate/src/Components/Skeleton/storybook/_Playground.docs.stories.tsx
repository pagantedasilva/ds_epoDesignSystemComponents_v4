import React from 'react';

import { Skeleton, SkeletonProps } from '..';

import { argTypes } from './config/argTypes';

export default {
  title: 'Information/Skeleton',
  component: Skeleton,
  argTypes: argTypes,
};

export const PlaygroundLite = ({ ...args }: SkeletonProps) => (
  <div className="p-m">
    <Skeleton {...args}></Skeleton>
  </div>
);
