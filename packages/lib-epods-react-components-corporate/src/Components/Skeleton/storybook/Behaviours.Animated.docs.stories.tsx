import React from 'react';
import { Skeleton, SkeletonProps } from '..';

export default {
  title: 'Information/Skeleton/Behaviours/Animations',
  component: Skeleton,
};

export const Animations = (args: SkeletonProps) => {
  return <Skeleton {...args} height="100px" width="100px" borderRadius="50%" animation />;
};
