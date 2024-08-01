import React from 'react';

import { Primary } from '@storybook/addon-docs';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';

import { Notification, NotificationProps } from '..';

export default {
  title: 'Overlays/Notification/Theme and layout/Basic',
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

export const Basic = ({
  title = 'Notification title',
  text = 'User communication coming from the system or from another user, i.e., inbox message',
}: NotificationProps) => <Notification text={text} title={title} />;
