import React from 'react';
import { Avatar } from '../index';
import { AvatarProps } from '../types';
import { argTypes } from './config/argTypes';
import { MIcon } from '@epo/epods-react-components/lib/Components/Icon';

export default {
  title: 'Information/Avatar',
  component: Avatar,
  argTypes: argTypes,
  args: {
    story: 'prod',
  },
};

export const PlaygroundLite = ({ name = 'Florinel Maierean', size, ...args }: AvatarProps) => {
  return (
    <div className="p-m d-flex align-items-center">
      <Avatar {...args} name={name}></Avatar>
      <span className="ml-s">{name}</span>
    </div>
  );
};
