import { ArgsTable, Primary, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
import React, { useState } from 'react';
import { Decorator } from '../../../Utilities/Storybook/DocsDecorator';
import { argTypes } from './config/argTypes';
import { examplesJson, infoDescription } from './config/DocsConfig';
import { IPropTypes, RadioGroup } from './RadioDoc';

export default {
  title: 'Forms/RadioGroup',
  component: RadioGroup,
  argTypes: argTypes,
  args: {
    story: 'prod',
  },
  parameters: {
    ...Decorator(Primary, ArgsTable, PRIMARY_STORY, examplesJson, infoDescription, argTypes),
  },
};

export const PlaygroundLite = ({ size, ...args }: IPropTypes) => {
  const [value, setValue] = useState('1');
  const radioHandler = (e: any) => {
    setValue(e.target.value);
  };
  return (
    <div className="p-m">
      <div style={{ minWidth: 500 }}>
        <RadioGroup
          {...args}
          name="option"
          /* items={[
						{
							label: 'label 001',
							value: '1',
							description: 'A description.',
						},
						{
							label: 'label 002',
							value: '2',
							description: 'A medium description.',
						},
						{
							label: 'label 003',
							value: '3',
						},
					]} */
          value={args.value || value}
          size={size}
          onChange={radioHandler}
        ></RadioGroup>
      </div>
    </div>
  );
};
