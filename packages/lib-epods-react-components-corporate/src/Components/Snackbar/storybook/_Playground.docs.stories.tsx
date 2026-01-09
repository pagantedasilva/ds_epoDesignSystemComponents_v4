import React from 'react';
import { Snackbar, SnackBarProps } from '..';
import { argTypes } from './config/argTypes';

export default {
  title: 'Overlays/Snackbar',
  component: Snackbar,
  argTypes: argTypes,
  args: {
    story: 'prod',
  },
};

export const PlaygroundLite = ({ text = 'This is an example of a feedback message', ...args }: SnackBarProps) => {
  return (
    <div className="p-m my-0" style={{ height: '120px', paddingRight: '80px' }}>
      <Snackbar {...args} text={text} />
    </div>
  );
};
