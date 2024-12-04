import React from 'react';
import { Avatar } from '../index';
import { AvatarProps } from '../types';
import { argTypes } from './config/argTypes';

export default {
  title: 'Information/Avatar',
  component: Avatar,
  argTypes: argTypes,
};

export const PlaygroundLite = ({ name, size, icon = false, ...args }: AvatarProps) => {
  return (
    <div className="p-m d-flex align-items-center">
      <Avatar {...args} name={name} size={size} icon={icon} />
      <span className="ml-s">{name}</span>
    </div>
  );
};
