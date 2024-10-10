import React from 'react';
import { DatePicker } from '../index';
import { DatePickerProps } from '..';
import { argTypes } from './config/argTypes';

export default {
  title: 'Information/DatePicker',
  component: DatePicker,
  argTypes: argTypes,
  args: {
    story: 'prod',
  },
};

export const PlaygroundLite = ({ ...args }: DatePickerProps) => {
  const { variant, DatePickerText, position } = args;

  return (
    <div>
      <DatePicker 
      // variant={variant} DatePickerText={DatePickerText} position={position}
      >
        {DatePickerText}
      </DatePicker>
    </div>
  );
};
