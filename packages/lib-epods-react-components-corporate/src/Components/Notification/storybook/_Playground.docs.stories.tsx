import React from 'react';

import { argTypes } from './config/argTypes';
import { Notification } from '../index';
import { NotificationProps } from '../types';
import { actionMap } from '../helpers/notificationHelpers';

export default {
  title: 'Overlays/Notification',
  component: Notification,
  argTypes: argTypes,
};

export const PlaygroundLite = ({ type, ...args }: NotificationProps) => {
  return (
    <div style={{ display: 'flex', width: '100%', justifyContent: 'center' }}>
      <Notification
        title={type.charAt(0).toUpperCase() + type.slice(1)}
        showIcon
        closeable
        link={{
          text: actionMap[type],
          url: 'javascript:void(0)',
        }}
        text="Communication from the system or from another user, e.g an inbox message."
        type={type}
        {...args}
      ></Notification>
    </div>
  );
};
