import React from 'react';

import { Input, InputProps } from '..';
import { FormControl } from '../../Form-control';
import { argTypes } from './config/argTypes';

export default {
  title: 'Forms/Input/Types/Password',
  component: Input,
  argTypes: argTypes,
  parameters: {
    actions: {},
    docs: {
      source: {
        type: 'code',
        code: `export const Password = (args: InputProps) => {
					const [value, setValue] = React.useState('1234');

					return (
						<div className="d-flex flex-wrap">
							<div className="w-6-24 pr-m">
								<FormControl label="Default" caption={() => 'Input password'}>
									<Input
										size={args.size}
										// we need an unique id for password input for FormControl to
										// correctly associate the label
										id="input-1"
										placeholder="Placeholder"
										onChange={(event) => setValue(event.currentTarget.value)}
										type="password"
										value={value}
									/>
								</FormControl>
							</div>
							<div className="w-6-24 pr-m">
								<FormControl label="Disabled" caption={() => 'Input password'} disabled>
									<Input
										size={args.size}
										// we need an unique id for password input for FormControl to
										// correctly associate the label
										id="input-2"
										placeholder="Placeholder"
										type="password"
									/>
								</FormControl>
							</div>
							<div className="w-6-24 pr-m">
								<FormControl label="ReadOnly" caption={() => 'Input password'}>
									<Input
										size={args.size}
										// we need an unique id for password input for FormControl to
										// correctly associate the label
										id="input-3"
										placeholder="Placeholder"
										readOnly
										type="password"
									/>
								</FormControl>
							</div>
							<div className="w-6-24 pr-m">
								<FormControl label="Error" caption={() => 'Input password'} error>
									<Input
										size={args.size}
										// we need an unique id for password input for FormControl to
										// correctly associate the label
										id="input-4"
										type="password"
										placeholder="Placeholder"
									/>
								</FormControl>
							</div>
							<div className="w-6-24 pr-m">
								<FormControl label="Positive" caption={() => 'Input password'} positive>
									<Input
										size={args.size}
										// we need an unique id for password input for FormControl to
										// correctly associate the label
										id="input-5"
										type="password"
										placeholder="Placeholder"
									/>
								</FormControl>
							</div>
							<div className="w-6-24 pr-m">
								<FormControl label="Warning" warning caption={() => 'Input password'}>
									<Input
										size={args.size}
										// we need an unique id for password input for FormControl to
										// correctly associate the label
										id="input-6"
										type="password"
										placeholder="Placeholder"
										warning
									/>
								</FormControl>
							</div>
						</div>
					);
				};
				`,
      },
    },
  },
};

export const Password = (args: InputProps) => {
  const [value, setValue] = React.useState('1234');

  return (
    <div className="d-flex flex-wrap">
      <div className="w-6-24 pr-m">
        <FormControl label="Default" caption={() => 'Input password'}>
          <Input
            size={args.size}
            // we need an unique id for password input for FormControl to
            // correctly associate the label
            id="input-1"
            placeholder="Placeholder"
            onChange={(event) => setValue(event.currentTarget.value)}
            type="password"
            value={value}
          />
        </FormControl>
      </div>
      <div className="w-6-24 pr-m">
        <FormControl label="Disabled" caption={() => 'Input password'} disabled>
          <Input
            size={args.size}
            // we need an unique id for password input for FormControl to
            // correctly associate the label
            id="input-2"
            placeholder="Placeholder"
            type="password"
          />
        </FormControl>
      </div>
      <div className="w-6-24 pr-m">
        <FormControl label="ReadOnly" caption={() => 'Input password'}>
          <Input
            size={args.size}
            // we need an unique id for password input for FormControl to
            // correctly associate the label
            id="input-3"
            placeholder="Placeholder"
            readOnly
            type="password"
          />
        </FormControl>
      </div>
      <div className="w-6-24 pr-m">
        <FormControl label="Error" caption={() => 'Input password'} error>
          <Input
            size={args.size}
            // we need an unique id for password input for FormControl to
            // correctly associate the label
            id="input-4"
            type="password"
            placeholder="Placeholder"
          />
        </FormControl>
      </div>
      <div className="w-6-24 pr-m">
        <FormControl label="Positive" caption={() => 'Input password'} positive>
          <Input
            size={args.size}
            // we need an unique id for password input for FormControl to
            // correctly associate the label
            id="input-5"
            type="password"
            placeholder="Placeholder"
          />
        </FormControl>
      </div>
      <div className="w-6-24 pr-m">
        <FormControl label="Warning" warning caption={() => 'Input password'}>
          <Input
            size={args.size}
            // we need an unique id for password input for FormControl to
            // correctly associate the label
            id="input-6"
            type="password"
            placeholder="Placeholder"
            warning
          />
        </FormControl>
      </div>
    </div>
  );
};
