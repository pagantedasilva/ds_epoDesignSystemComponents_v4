import React from 'react';
import { Input } from '..';
import { FormControl } from '../../FormControl';

export default {
  title: 'Forms/Input/Types',
  component: Input,
  parameters: {
    controls: { disable: true },
  },
};

export const PasswordInput = () => {
  return (
    <div style={{ width: '300px' }} className="mb-m">
      <FormControl label={'Default  password input'} caption={'Helper text'} required>
        <Input aria-label="Input label" id="default-input" placeholder="Placeholder..." type="password"></Input>
      </FormControl>
      <FormControl label={'Positive password input'} caption={'Helper text'} required>
        <Input
          aria-label="Input label"
          id="default-input"
          placeholder="Placeholder..."
          positive
          type="password"
        ></Input>
      </FormControl>
      <FormControl label={'Error password input'} caption={'Helper text'} required>
        <Input aria-label="Input label" id="default-input" placeholder="Placeholder..." error type="password"></Input>
      </FormControl>
      <FormControl label={'Disabled password input'} caption={'Helper text'} required>
        <Input
          aria-label="Input label"
          id="default-input"
          placeholder="Placeholder..."
          disabled
          type="password"
        ></Input>
      </FormControl>
    </div>
  );
};
