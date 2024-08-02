import React from 'react';
import { Textarea } from '..';
import { argTypes } from './config/argTypes';
import { TextareaProps } from '../types';

export default {
  title: 'Forms/Textarea',
  component: Textarea,
  argTypes: argTypes,
  args: {
    story: 'prod',
  },
};

export const Playground = ({ ...args }: TextareaProps) => {
  return (
    <div style={{ width: '384px' }}>
      <Textarea {...args}></Textarea>
    </div>
  );
};
