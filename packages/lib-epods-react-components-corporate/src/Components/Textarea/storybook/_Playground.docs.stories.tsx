import React from 'react';
import { Textarea } from '..';
import { FormControl } from '../../FormControl';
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

export const Playground = ({ disabled, error, required, ...args }: TextareaProps) => {
  return (
    <div style={{ maxWidth: '384px' }}>
      <FormControl label="Label" caption="Helper message" disabled={disabled} error={error} required={required}>
        <Textarea
          {...args}
          disabled={disabled}
          error={error}
          required={required}
          aria-label="Textarea label"
        ></Textarea>
      </FormControl>
    </div>
  );
};
