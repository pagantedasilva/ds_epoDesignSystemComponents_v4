import React from 'react';
import { PlaceholderComponent } from '@epo/epods-react-components/src/Utilities/utils/Storybook/Customs';
import { Button } from '@epo/epods-react-components/src/Components/Button';
import { Snackbar } from '..';
import { Link } from '@epo/epods-react-components/src/Components/Link';
import { NotificationFooter } from '@epo/epods-react-components/src/Components/Notification';
import { argTypes } from './config/argTypes';

export default {
  title: 'Overlays/Snackbar/Theme and layout/Cutom Layout',
  component: Snackbar,
  argTypes: argTypes,
};

export const CutomLayout = ({ ...args }) => (
  <div>
    <Snackbar
      {...args}
      link={{ text: `Undo`, url: 'javascript:void(0)' }}
      className="w-100"
      text={
        <div className="w-100">
          <PlaceholderComponent className="mt-0" />
          <NotificationFooter>
            <Link href="#">Read more</Link>
            <Button>Go</Button>
          </NotificationFooter>
        </div>
      }
    />
  </div>
);
