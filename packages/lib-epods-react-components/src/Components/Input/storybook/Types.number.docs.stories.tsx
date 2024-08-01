import React from 'react';

import { Input, InputProps } from '..';
import { FormControl } from '../../Form-control';
import { argTypes } from './config/argTypes';

export default {
  title: 'Forms/Input/Types/Number',
  component: Input,
  argTypes: argTypes,
  parameters: {
    actions: {},
    docs: {
      source: {
        type: 'code',
        code: `export const Number = (args: InputProps) => {
					return (
						<div className="d-flex flex-wrap">
							<div className="w-6-24 pr-m">
								<FormControl label="Default" caption={() => 'Input number'}>
									<Input
										size={args.size}
										placeholder="Placeholder"
										aria-label="Real label"
										type="number"
										inputMode="numeric"
									/>
								</FormControl>
							</div>
							<div className="w-6-24 pr-m">
								<FormControl label="Disabled" caption={() => 'Input number'} disabled>
									<Input
										size={args.size}
										placeholder="Placeholder"
										aria-label="Real label"
										type="number"
										inputMode="numeric"
									/>
								</FormControl>
							</div>
							<div className="w-6-24 pr-m">
								<FormControl label="ReadOnly" caption={() => 'Input number'}>
									<Input
										size={args.size}
										placeholder="Placeholder"
										aria-label="Real label"
										readOnly
										type="number"
										inputMode="numeric"
									/>
								</FormControl>
							</div>
							<div className="w-6-24 pr-m">
								<FormControl label="Error" caption={() => 'Input number'} error>
									<Input
										size={args.size}
										type="number"
										placeholder="Placeholder"
										aria-label="Real label"
										inputMode="numeric"
									/>
								</FormControl>
							</div>
							<div className="w-6-24 pr-m">
								<FormControl label="Positive" caption={() => 'Input number'} positive>
									<Input
										size={args.size}
										type="number"
										placeholder="Placeholder"
										aria-label="Real label"
										inputMode="numeric"
									/>
								</FormControl>
							</div>
							<div className="w-6-24 pr-m">
								<FormControl label="Warning" warning caption={() => 'Input number'}>
									<Input
										size={args.size}
										type="number"
										placeholder="Placeholder"
										aria-label="Real label"
										inputMode="numeric"
										warning
									/>
								</FormControl>
							</div>
						</div>
					);
				};`,
      },
    },
  },
};

export const Number = (args: InputProps) => {
  return (
    <div className="d-flex flex-wrap">
      <div className="w-6-24 pr-m">
        <FormControl label="Default" caption={() => 'Input number'}>
          <Input size={args.size} placeholder="Placeholder" aria-label="Real label" type="number" inputMode="numeric" />
        </FormControl>
      </div>
      <div className="w-6-24 pr-m">
        <FormControl label="Disabled" caption={() => 'Input number'} disabled>
          <Input size={args.size} placeholder="Placeholder" aria-label="Real label" type="number" inputMode="numeric" />
        </FormControl>
      </div>
      <div className="w-6-24 pr-m">
        <FormControl label="ReadOnly" caption={() => 'Input number'}>
          <Input
            size={args.size}
            placeholder="Placeholder"
            aria-label="Real label"
            readOnly
            type="number"
            inputMode="numeric"
          />
        </FormControl>
      </div>
      <div className="w-6-24 pr-m">
        <FormControl label="Error" caption={() => 'Input number'} error>
          <Input size={args.size} type="number" placeholder="Placeholder" aria-label="Real label" inputMode="numeric" />
        </FormControl>
      </div>
      <div className="w-6-24 pr-m">
        <FormControl label="Positive" caption={() => 'Input number'} positive>
          <Input size={args.size} type="number" placeholder="Placeholder" aria-label="Real label" inputMode="numeric" />
        </FormControl>
      </div>
      <div className="w-6-24 pr-m">
        <FormControl label="Warning" warning caption={() => 'Input number'}>
          <Input
            size={args.size}
            type="number"
            placeholder="Placeholder"
            aria-label="Real label"
            inputMode="numeric"
            warning
          />
        </FormControl>
      </div>
    </div>
  );
};
