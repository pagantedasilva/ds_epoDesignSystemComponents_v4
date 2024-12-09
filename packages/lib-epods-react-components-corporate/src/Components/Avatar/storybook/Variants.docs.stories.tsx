import React from 'react';
import { Avatar } from '../index';

export default {
  title: 'Information/Avatar/Variants',
  component: Avatar,
  parameters: {
    controls: {
      exclude: /.*/g,
    },
  },
};

export const Variants = () => {
  return (
    <div className="p-m d-flex align-items-center flex-column">
      Image
      <div className="p-m d-flex align-items-start gap-s">
        <Avatar name="John Marston" src={'https://picsum.photos/id/433/72'} size="small" />
        <Avatar name="John Marston" src={'https://picsum.photos/id/433/72'} size="normal" />
        <Avatar name="John Marston" src={'https://picsum.photos/id/433/72'} size="large" />
      </div>
      Icon
      <div className="p-m d-flex align-items-start gap-s">
        <Avatar name="John Marston" icon={true} size="small" shape="circle" />
        <Avatar name="John Marston" icon={true} size="normal" />
        <Avatar name="John Marston" icon={true} size="large" />
      </div>
      Initials
      <div className="p-m d-flex align-items-start gap-s">
        <Avatar name="John Marston" size="small" />
        <Avatar name="John Marston" size="normal" />
        <Avatar name="John Marston" size="large" />
      </div>
    </div>
  );
};
