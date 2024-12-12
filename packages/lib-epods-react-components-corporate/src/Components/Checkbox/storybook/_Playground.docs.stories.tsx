import React, { useEffect } from 'react';
import { Checkbox } from '../index';
import { CheckboxProps } from '../types';
import { argTypes } from './config/argTypes';

export default {
  title: 'Forms/Checkbox',
  component: Checkbox,
  argTypes: argTypes,
};

export const PlaygroundLite = ({ ...args }: CheckboxProps) => {
  const [value, setValue] = React.useState(args.checked);

  useEffect(() => {
    setValue(args.checked);
  }, [args.checked]);

  return (
    <div className="p-m my-0 w-fitcontent">
      <Checkbox
        {...args}
        checked={value}
        onChange={(e: any) => {
          setValue(e.target.checked);
        }}
      >
        {args.children}
      </Checkbox>
    </div>
  );
};
