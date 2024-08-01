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
    docs: {
      source: {
        type: 'code',
        code: `export const Colour = (args: InputProps) => {
					return (
						<div className="d-flex flex-wrap">
							<div className="w-6-24 pr-m">
								<FormControl label={'Default'} caption={() => 'Input color'}>
									<Input size={args.size} placeholder="Placeholder" aria-label="Real label" type="color" />
								</FormControl>
							</div>
							<div className="w-6-24 pr-m">
								<FormControl label={'Disabled'} caption={() => 'Input color'} disabled>
									<Input size={args.size} placeholder="Placeholder" aria-label="Real label" type="color" />
								</FormControl>
							</div>
							<div className="w-6-24 pr-m">
								<FormControl label={'ReadOnly'} caption={() => 'Input color'}>
									<Input size={args.size} placeholder="Placeholder" aria-label="Real label" readOnly type="color" />
								</FormControl>
							</div>
							<div className="w-6-24 pr-m">
								<FormControl label={'Error'} caption={() => 'Input color'} error>
									<Input size={args.size} type="color" placeholder="Placeholder" aria-label="Real label" />
								</FormControl>
							</div>
							<div className="w-6-24 pr-m">
								<FormControl label={'Positive'} caption={() => 'Input color'} positive>
									<Input size={args.size} type="color" placeholder="Placeholder" aria-label="Real label" />
								</FormControl>
							</div>
							<div className="w-6-24 pr-m">
								<FormControl label={'Warning'} warning caption={() => 'Input color'}>
									<Input size={args.size} type="color" placeholder="Placeholder" aria-label="Real label" warning />
								</FormControl>
							</div>
						</div>
					);
				};`,
      },
    },
  },
};

export const Colour = (args: InputProps) => {
  return (
    <div className="d-flex flex-wrap">
      <div className="w-6-24 pr-m">
        <FormControl label={'Default'} caption={() => 'Input color'}>
          <Input size={args.size} placeholder="Placeholder" aria-label="Real label" type="color" />
        </FormControl>
      </div>
      <div className="w-6-24 pr-m">
        <FormControl label={'Disabled'} caption={() => 'Input color'} disabled>
          <Input size={args.size} placeholder="Placeholder" aria-label="Real label" type="color" />
        </FormControl>
      </div>
      <div className="w-6-24 pr-m">
        <FormControl label={'ReadOnly'} caption={() => 'Input color'}>
          <Input size={args.size} placeholder="Placeholder" aria-label="Real label" readOnly type="color" />
        </FormControl>
      </div>
      <div className="w-6-24 pr-m">
        <FormControl label={'Error'} caption={() => 'Input color'} error>
          <Input size={args.size} type="color" placeholder="Placeholder" aria-label="Real label" />
        </FormControl>
      </div>
      <div className="w-6-24 pr-m">
        <FormControl label={'Positive'} caption={() => 'Input color'} positive>
          <Input size={args.size} type="color" placeholder="Placeholder" aria-label="Real label" />
        </FormControl>
      </div>
      <div className="w-6-24 pr-m">
        <FormControl label={'Warning'} warning caption={() => 'Input color'}>
          <Input size={args.size} type="color" placeholder="Placeholder" aria-label="Real label" warning />
        </FormControl>
      </div>
    </div>
  );
};
