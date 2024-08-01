import React from 'react';
import { Textarea, TextareaProps } from '..';
import { FormControl } from '../../Form-control';
import { argTypes } from './config/argTypes';

export default {
  title: 'Forms/Textarea/Theme and layout/Themes',
  component: Textarea,
  argTypes: argTypes,
  parameters: {
    actions: {},
    docs: {
      source: {
        type: 'code',
        code: `export const Themes = (args: TextareaProps) => {
					return (
						<div className="d-flex flex-wrap">
							<div className="w-6-24 pr-m">
								<FormControl label="Default">
									<Textarea size={args.size} placeholder="Placeholder" aria-label="Real label" />
								</FormControl>
							</div>
							<div className="w-6-24 pr-m">
								<FormControl label="Disabled" disabled>
									<Textarea size={args.size} placeholder="Placeholder" aria-label="Real label" />
								</FormControl>
							</div>
							<div className="w-6-24 pr-m">
								<FormControl label="ReadOnly">
									<Textarea size={args.size} placeholder="Placeholder" aria-label="Real label" readOnly />
								</FormControl>
							</div>
							<div className="w-6-24 pr-m">
								<FormControl label="Error" error>
									<Textarea size={args.size} placeholder="Placeholder" aria-label="Real label" />
								</FormControl>
							</div>
							<div className="w-6-24 pr-m">
								<FormControl label="Positive" positive>
									<Textarea size={args.size} placeholder="Placeholder" aria-label="Real label" />
								</FormControl>
							</div>
							<div className="w-6-24 pr-m">
								<FormControl label="Warning">
									<Textarea size={args.size} placeholder="Placeholder" aria-label="Real label" warning />
								</FormControl>
							</div>
						</div>
					);
				};`,
      },
    },
  },
};

export const Themes = (args: TextareaProps) => {
  return (
    <div className="d-flex flex-wrap">
      <div className="w-6-24 pr-m">
        <FormControl label="Default">
          <Textarea size={args.size} placeholder="Placeholder" aria-label="Real label" />
        </FormControl>
      </div>
      <div className="w-6-24 pr-m">
        <FormControl label="Disabled" disabled>
          <Textarea size={args.size} placeholder="Placeholder" aria-label="Real label" />
        </FormControl>
      </div>
      <div className="w-6-24 pr-m">
        <FormControl label="ReadOnly">
          <Textarea size={args.size} placeholder="Placeholder" aria-label="Real label" readOnly />
        </FormControl>
      </div>
      <div className="w-6-24 pr-m">
        <FormControl label="Error" error>
          <Textarea size={args.size} placeholder="Placeholder" aria-label="Real label" />
        </FormControl>
      </div>
      <div className="w-6-24 pr-m">
        <FormControl label="Positive" positive>
          <Textarea size={args.size} placeholder="Placeholder" aria-label="Real label" />
        </FormControl>
      </div>
      <div className="w-6-24 pr-m">
        <FormControl label="Warning">
          <Textarea size={args.size} placeholder="Placeholder" aria-label="Real label" warning />
        </FormControl>
      </div>
    </div>
  );
};
