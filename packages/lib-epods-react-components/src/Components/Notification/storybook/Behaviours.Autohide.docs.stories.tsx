import React from 'react';

import { Primary } from '@storybook/addon-docs/blocks';
import { playgroundStyles, PlaceholderComponent } from '../../../Utilities/utils/Storybook/Customs';

import { Notification, NotificationFooter, NotificationProps } from '..';

export default {
  title: 'Overlays/Notification/Behaviours/Autohide',
  component: Notification,
  parameters: {
    docs: {
      page: () => (
        <div className="docstable">
          <style>{playgroundStyles}</style>
          <Primary />
        </div>
      ),
    },
  },
};

export const Autohide = ({
  text = 'User communication coming from the system or from another user, i.e., inbox message',
  externalLink = { text: 'Take action', action: () => alert('click') },
  link = { text: 'Open page', url: 'javascript:void(0)' },
  ...args
}: NotificationProps) => (
  <>
    <Notification
      text={'Here is a clear explanation of the message props: autohide'}
      theme="info"
      externalLink={{ text: 'Take action', action: () => alert('click') }}
      link={{ text: 'Open page', url: 'javascript:void(0)' }}
    />
  </>
);
