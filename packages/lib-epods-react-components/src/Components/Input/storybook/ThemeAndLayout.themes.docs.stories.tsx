import React from 'react';
import { Input, InputProps } from '..';
import { FormControl } from '../../Form-control';
import { argTypes } from './config/argTypes';

export default {
  title: 'Forms/Input/Theme and layout/Themes',
  component: Input,
  argTypes: argTypes,
  parameters: {
    actions: {},
    docs: {
      source: {
        type: 'code',
        code: `export const Themes = (args: InputProps) => {
					return (
						<div className="d-flex flex-wrap">
							<div className="w-6-24 pr-m">
								<FormControl label="Default">
									<Input size={args.size} placeholder="Placeholder" aria-label="Real label" />
								</FormControl>
							</div>
							<div className="w-6-24 pr-m">
								<FormControl label="Disabled" disabled>
									<Input size={args.size} placeholder="Placeholder" aria-label="Real label" />
								</FormControl>
							</div>
							<div className="w-6-24 pr-m">
								<FormControl label="ReadOnly">
									<Input size={args.size} placeholder="Placeholder" aria-label="Real label" readOnly />
								</FormControl>
							</div>
							<div className="w-6-24 pr-m">
								<FormControl label="Error" error>
									<Input size={args.size} placeholder="Placeholder" aria-label="Real label" />
								</FormControl>
							</div>
							<div className="w-6-24 pr-m">
								<FormControl label="Positive" positive>
									<Input size={args.size} placeholder="Placeholder" aria-label="Real label" />
								</FormControl>
							</div>
							<div className="w-6-24 pr-m">
								<FormControl label="Warning">
									<Input size={args.size} placeholder="Placeholder" aria-label="Real label" warning />
								</FormControl>
							</div>
						</div>
					);
				};`,
      },
    },
  },
};

export const Themes = (args: InputProps) => {
  return (
    <div className="d-flex flex-wrap">
      <div className="w-6-24 pr-m">
        <FormControl label="Default">
          <Input size={args.size} placeholder="Placeholder" aria-label="Real label" />
        </FormControl>
      </div>
      <div className="w-6-24 pr-m">
        <FormControl label="Disabled" disabled>
          <Input size={args.size} placeholder="Placeholder" aria-label="Real label" />
        </FormControl>
      </div>
      <div className="w-6-24 pr-m">
        <FormControl label="ReadOnly">
          <Input size={args.size} placeholder="Placeholder" aria-label="Real label" readOnly />
        </FormControl>
      </div>
      <div className="w-6-24 pr-m">
        <FormControl label="Error" error>
          <Input size={args.size} placeholder="Placeholder" aria-label="Real label" />
        </FormControl>
      </div>
      <div className="w-6-24 pr-m">
        <FormControl label="Positive" positive>
          <Input size={args.size} placeholder="Placeholder" aria-label="Real label" />
        </FormControl>
      </div>
      <div className="w-6-24 pr-m">
        <FormControl label="Warning">
          <Input size={args.size} placeholder="Placeholder" aria-label="Real label" warning />
        </FormControl>
      </div>
    </div>
  );
};
