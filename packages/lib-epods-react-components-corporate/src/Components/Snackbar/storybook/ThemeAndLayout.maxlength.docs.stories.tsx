import React from 'react';
import { Snackbar } from '..';
import { argTypes } from './config/argTypes';

export default {
  title: 'Overlays/Snackbar/Theme and layout/Max Length',
  component: Snackbar,
  argTypes: argTypes,
};

export const MaxLength = ({ ...args }) => {
  const text =
    'Max text length: 150 characters (includes title, message and link text). If text length is more than 150 characters, we will show it with ellipsis. Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum is simply dummy text of the printing and typesetting industry.';
  const link = { text: 'Open page', url: 'javascript:void(0)' };
  return (
    <div className="p-m my-0" style={{ height: '120px', paddingRight: '80px' }}>
      <Snackbar {...args} text={text} link={link} className="w-100" />
    </div>
  );
};
