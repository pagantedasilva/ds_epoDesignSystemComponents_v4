import React from 'react';
import { Input } from '..';
import { FormControl } from '../../FormControl';

export default {
  title: 'Forms/Input/States',
  component: Input,
  parameters: {
    controls: { disable: true },
  },
};

export const InputStates = () => {
  return (
    <div style={{ width: '300px' }} className="mb-m">
      <FormControl label={'Default input'} caption={'Helper text'}>
        <Input aria-label="Input label" id="default-input" placeholder="Placeholder..." autoComplete="on"></Input>
      </FormControl>
      <FormControl label={'Positive input'} caption={'Helper text'} error>
        <Input aria-label="Input label" id="positive-input" placeholder="Placeholder..." error></Input>
      </FormControl>
      <FormControl label={'Error input'} caption={'Helper text'} positive>
        <Input aria-label="Input label" id="error-input" placeholder="Placeholder..." positive></Input>
      </FormControl>
      <FormControl label={'Disabled input'} caption={'Helper text'} disabled>
        <Input aria-label="Input label" id="disabled-input" placeholder="Placeholder..." disabled></Input>
      </FormControl>
    </div>
  );
};
