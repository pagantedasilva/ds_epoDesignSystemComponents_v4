import React from 'react';
import { Radio } from '../../Radio';
import { RadioGroup } from '../index';
import { RadioGroupProps } from '../types';
import { argTypes } from './config/argTypes';
import { FormControl } from '../../FormControl';

export default {
  title: 'Forms/RadioGroup',
  component: RadioGroup,
  argTypes: argTypes,
};

export const Playground = ({ size, ...args }: RadioGroupProps) => {
  const [value, setValue] = React.useState('1');
  const radioHandler = (e: any) => {
    setValue(e.target.value);
  };

  return (
    <div className="p-m">
      <FormControl label="Label" caption="Helper message">
        <RadioGroup {...args} name="option" value={args.value || value} size={size} onChange={radioHandler}>
          <Radio value="1">{'Medium label.'}</Radio>
          <Radio value="2">{'Medium label'}</Radio>
        </RadioGroup>
      </FormControl>
    </div>
  );
};
