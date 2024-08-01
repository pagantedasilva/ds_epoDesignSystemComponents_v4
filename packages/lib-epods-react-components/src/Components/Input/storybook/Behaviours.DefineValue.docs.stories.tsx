import React, { useState } from 'react';
import { Input, InputProps } from '..';
import { Button } from '../../Button';
import { argTypes } from './config/argTypes';

export default {
  title: 'Forms/Input/Behaviours/Define Value',
  component: Input,
  argTypes: argTypes,
  parameters: {
    actions: {},
    docs: {
      source: {
        type: 'code',
        code: `export const DefineValue = (args: InputProps) => {
						const [value, setValue] = useState('Default');
						
						return (
							<div className="p-m">
								<Input size={args.size}
									placeholder="Placeholder"
									clearable
									value={value}
									aria-label="Real label"
									onChange={(e: any) => setValue(e.target.value)}
									iconBefore="search"
									className="w-8-24"
								/>
								<p>
									<b>Value: </b> {value}
								</p>
								<Button onClick={() => setValue('Value changed!')}>Change value from external event</Button>
							</div>
						);
					};`,
      },
    },
  },
};

export const DefineValue = (args: InputProps) => {
  const [value, setValue] = useState('Default');

  return (
    <div className="p-m">
      <Input
        size={args.size}
        placeholder="Placeholder"
        clearable
        value={value}
        aria-label="Real label"
        onChange={(e: any) => setValue(e.target.value)}
        iconBefore="search"
        className="w-8-24"
      />
      <p>
        <b>Value: </b> {value}
      </p>
      <Button onClick={() => setValue('Value changed!')}>Change value from external event</Button>
    </div>
  );
};
