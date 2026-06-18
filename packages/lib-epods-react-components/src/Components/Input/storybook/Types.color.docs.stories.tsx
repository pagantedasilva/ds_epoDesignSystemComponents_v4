import React from 'react';

import { Input, InputProps } from '..';
import { FormControl } from '../../Form-control';
import { argTypes } from './config/argTypes';

export default {
  title: 'Forms/Input/Types/Colour',
  component: Input,
  argTypes: argTypes,
  parameters: {
    actions: {},
    docs: {},
  },
};

export const Colour = (args: InputProps) => {
  return (
    <div className="d-flex flex-wrap">
      <div className="w-6-24 pr-m">
        <FormControl label={'Default'} caption={() => 'Select a colour'}>
          <Input size={args.size} placeholder="Placeholder" aria-label="Real label" type="color" />
        </FormControl>
      </div>
      <div className="w-6-24 pr-m">
        <FormControl label={'Disabled'} caption={() => 'Select a colour'} disabled>
          <Input size={args.size} placeholder="Placeholder" aria-label="Real label" type="color" />
        </FormControl>
      </div>
      <div className="w-6-24 pr-m">
        <FormControl label={'Read-only'} caption={() => 'Select a colour'}>
          <Input size={args.size} placeholder="Placeholder" aria-label="Real label" readOnly type="color" />
        </FormControl>
      </div>
      <div className="w-6-24 pr-m">
        <FormControl label={'Error'} caption={() => 'Select a colour'} error>
          <Input size={args.size} type="color" placeholder="Placeholder" aria-label="Real label" />
        </FormControl>
      </div>
      <div className="w-6-24 pr-m">
        <FormControl label={'Positive'} caption={() => 'Select a colour'} positive>
          <Input size={args.size} type="color" placeholder="Placeholder" aria-label="Real label" />
        </FormControl>
      </div>
      <div className="w-6-24 pr-m">
        <FormControl label={'Warning'} warning caption={() => 'Select a colour'}>
          <Input size={args.size} type="color" placeholder="Placeholder" aria-label="Real label" warning />
        </FormControl>
      </div>
    </div>
  );
};
