import React from 'react';

import { argTypes } from './config/argTypes';
import { Notification } from '../index';
import { NotificationProps } from '../types';

export default {
  title: 'Overlays/Notification',
  component: Notification,
  argTypes: argTypes,
};

export const PlaygroundLite = ({ ...args }: NotificationProps) => {
  return (
    <div style={{width: '800px'}}>
      <Notification {...args} />
    </div>
  );
};
