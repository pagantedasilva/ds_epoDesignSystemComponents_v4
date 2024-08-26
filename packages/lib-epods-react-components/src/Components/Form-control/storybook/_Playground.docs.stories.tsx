import { ArgsTable, Primary, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
import React from 'react';
import { FormGroupProps } from '..';
import { Decorator } from '../../../Utilities/Storybook/DocsDecorator';
import { FormControl } from '../../Form-control';
import { argTypes } from './config/argTypes';
import { examplesJson, infoDescription } from './config/DocsConfig';
import { Input } from '../../Input';

export default {
  title: 'Forms/FormControl',
  component: FormControl,
  argTypes: argTypes,
  args: {
    story: 'prod',
  },
  parameters: {
    ...Decorator(Primary, ArgsTable, PRIMARY_STORY, examplesJson, infoDescription, argTypes),
  },
};

export const PlaygroundLite = ({ ...args }: FormGroupProps) => {
  return (
    <div style={{ width: '200px' }}>
      <FormControl {...args}>
        <Input aria-label="Input label" id="hello-input" />
      </FormControl>
    </div>
  );
};
