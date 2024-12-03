import React from 'react';
import { Avatar } from '../index';
import { AvatarProps } from '../types';

export default {
  title: 'Information/Avatar/Variants',
  component: Avatar,
  argTypes: {},
  args: {
    story: 'prod',
  },
};

export const Variants = ({ name = 'Florinel Maierean', size }: AvatarProps) => {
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
        <Avatar icon={true} size="small" shape='circle'></Avatar>
        <Avatar icon={true} size="normal"></Avatar>
        <Avatar icon={true} size="large"></Avatar>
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
