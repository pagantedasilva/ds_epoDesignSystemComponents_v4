import React from 'react';
import { Snackbar } from '..';
import { argTypes } from './config/argTypes';

export default {
  title: 'Overlays/Snackbar/Theme and layout/Tooltip',
  component: Snackbar,
  argTypes: argTypes,
};

export const Tooltip = ({ ...args }) => {
  const feedbackSimpleText = 'Feedback message';
  return (
    <Snackbar
      {...args}
      displayTitleOnTooltip
      text={feedbackSimpleText}
      link={{ text: `Undo`, url: 'javascript:void(0)' }}
      className="w-100"
    />
  );
};
