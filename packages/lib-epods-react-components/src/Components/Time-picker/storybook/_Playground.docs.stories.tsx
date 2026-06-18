import React from 'react';
import { Label } from '../../Typography';
import { TimePickerProps } from '../types';
import { TimePicker } from '..';
import { argTypes } from './config/argTypes';

export default {
  title: 'Forms/TimePicker',
  component: TimePicker,
  argTypes,
};

export const Playground = ({ value, onChange, ...args }: TimePickerProps) => {
  return (
    <div style={{ maxWidth: '450px', height: '250px' }} className="p-m">
      <Label className="mb-s">Time picker label</Label>
      <TimePicker id="tp-example" {...args} />
    </div>
  );
};
