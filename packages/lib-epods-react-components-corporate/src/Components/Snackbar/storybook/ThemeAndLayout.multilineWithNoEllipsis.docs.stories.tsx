import React from 'react';
import { Snackbar } from '..';
import { argTypes } from './config/argTypes';

export default {
  title: 'Overlays/Snackbar/Theme and layout/Multiline With No Ellipsis',
  component: Snackbar,
  argTypes: argTypes,
};

export const MultilineWithNoEllipsis = ({ ...args }) => (
  <div>
    <Snackbar
      {...args}
      link={{ text: `Undo`, url: 'javascript:void(0)' }}
      noEllipsis
      multiline
      overrides={{
        Body: {
          style: {
            fontSize: '8px',
          },
        },
      }}
      text={
        'Max text length: 150 characters (includes title, message and link text). If text length is more than 150 characters, we will show it with ellipsis. Lorem Ipsum is simply dummy text of the printing and typesetting industry. Max text length: 150 characters (includes title, message and link text). If text length is more than 150 characters, we will show it with ellipsis. Lorem Ipsum is simply dummy text of the printing and typesetting industry.'
      }
      className="w-100"
    />
  </div>
);
