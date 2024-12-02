import React from 'react';
import { Avatar } from '../index';
import { AvatarProps } from '../types';
import { argTypes } from './config/argTypes';
import { MIcon } from '@epo/epods-react-components/lib/Components/Icon';

export default {
  title: 'Information/Avatar/Variants',
  component: Avatar,
  argTypes: {},
  args: {
    story: 'prod',
  },
};

export const Variants = ({ name = 'Jorge Fernandes', size }: AvatarProps) => {
  return (
    <div className="p-m d-flex align-items-center flex-column">
      Image
      <div className="p-m d-flex align-items-start gap-s">
        <Avatar  src={'https://picsum.photos/id/433/72'}  size="small"></Avatar>
        <Avatar src={'https://picsum.photos/id/433/72'}  size="normal"></Avatar>
        <Avatar src={'https://picsum.photos/id/433/72'}  size="large"></Avatar>
      </div>
      Icon
      <div className="p-m d-flex align-items-start gap-s">
        <Avatar icon={<MIcon icon="person" size="small" />} size="small" shape='circle'></Avatar>
        <Avatar icon={<MIcon icon="person" size="medium" />} size="normal"></Avatar>
        <Avatar icon={<MIcon icon="person" size="large" />} size="large"></Avatar>
      </div>
      Initials
      <div className="p-m d-flex align-items-start gap-s">
        <Avatar  name={name} size="small"></Avatar>
        <Avatar  name={name} size="normal"></Avatar>
        <Avatar  name={name} size="large"></Avatar>
      </div>
       {/* <span className="ml-s">{name}</span> */}
    </div>
  );
};
