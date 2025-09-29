import React from 'react';
import { argTypes } from './config/argTypes';
import { Input } from '..';
import { FormControl, FormControlLabel, FormControlTooltip } from '../../FormControl';
import { InputProps } from '../types';

export default {
  title: 'Forms/Input',
  component: Input,
  argTypes,
};

export const Playground = (props: InputProps) => {
  const { positive, error, disabled, ...inputProps } = props;

  return (
    <div style={{ width: '200px' }}>
      <FormControl
        label={
          <>
            <FormControlLabel>Label</FormControlLabel>
            <FormControlTooltip>with Tooltip</FormControlTooltip>
          </>
        }
        caption="Helper text"
        positive={positive}
        error={error}
        disabled={disabled}
      >
        <Input positive={positive} error={error} disabled={disabled} {...inputProps} />
      </FormControl>
    </div>
  );
};
