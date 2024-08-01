import React, { useState } from 'react';
import { Primary, ArgsTable, PRIMARY_STORY } from '@storybook/addon-docs';
import { Checkbox, CheckboxProps } from '..';

import { Decorator } from '../../../Utilities/Storybook/DocsDecorator';
import { examplesJson, infoDescription } from './config/DocsConfig';
import { argTypes } from './config/argTypes';

export default {
  title: 'Forms/Checkbox',
  component: Checkbox,
  argTypes: argTypes,
  args: {
    story: 'prod',
  },
  parameters: {
    ...Decorator(Primary, ArgsTable, PRIMARY_STORY, examplesJson, infoDescription, argTypes),
  },
};

export const Playground = ({
  children = 'Checkbox label',
  description = 'Optional text',
  size,
  ...args
}: CheckboxProps) => {
  const [value, setValue] = useState(false);
  return (
    <div
      className="p-m my-0"
      style={{
        width: 'fit-content',
      }}
    >
      <Checkbox
        {...args}
        aria-label="Checkbox label"
        data-attr="custom attr"
        description={description}
        checked={value}
        size={size}
        onChange={(e) => {
          setValue(e.target.checked);
          args.onChange && args.onChange(e);
        }}
      >
        {children}
      </Checkbox>
    </div>
  );
};
