import React from 'react';
import { FormControl, FormControlLabel, FormControlTooltip } from '..';
import { argTypes } from './config/argTypes';
//TODO change for new input component
import { Input } from '../../Input';
import { FormControlProps } from '../types';

export default {
  title: 'Forms/FormControl',
  component: FormControl,
  argTypes: argTypes,
  args: {
    story: 'prod',
  },
};

export const Playground = ({ label, disabled, ...args }: FormControlProps) => {
  return (
    <div style={{ width: '200px' }}>
      <FormControl {...args} label={label} disabled={disabled}>
        <Input aria-label="Input label" id="hello-input"></Input>
      </FormControl>
      <FormControl
        {...args}
        disabled={disabled}
        label={
          <>
            <FormControlLabel>Label</FormControlLabel>
            <FormControlTooltip disabled={disabled}>with Tooltip</FormControlTooltip>
          </>
        }
      >
        <Input aria-label="Input label 2" id="hello-input-2"></Input>
      </FormControl>
    </div>
  );
};
