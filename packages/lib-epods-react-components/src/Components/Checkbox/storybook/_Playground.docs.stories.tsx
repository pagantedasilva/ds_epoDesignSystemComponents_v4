import React, { useEffect, useState } from 'react';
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
  children = 'Checkbox very long label to test the labelMode',
  description = 'Optional text',
  size,
  checked,
  ...args
}: CheckboxProps) => {
  const [value, setValue] = useState(checked ?? false);

  useEffect(() => {
    setValue(checked ?? false);
  }, [checked]);

  return (
    <div className="p-m my-0 resizable">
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
