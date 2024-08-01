import React from 'react';

import { Skeleton, SkeletonProps } from '..';

import { Decorator } from '../../../Utilities/Storybook/DocsDecorator';
import { Primary, ArgsTable, PRIMARY_STORY } from '@storybook/addon-docs';
import { examplesJson, infoDescription } from './config/DocsConfig';
import { argTypes } from './config/argTypes';

export default {
  title: 'Information/Skeleton',
  component: Skeleton,
  argTypes: argTypes,
  args: {
    story: 'prod',
    height: '100px',
    width: '200px',
    animation: true,
  },
  parameters: {
    ...Decorator(Primary, ArgsTable, PRIMARY_STORY, examplesJson, infoDescription, argTypes),
  },
};

export const PlaygroundLite = ({ ...args }: SkeletonProps) => (
  <div className="p-m">
    <Skeleton {...args}></Skeleton>
  </div>
);
