import React from 'react';
import { SplitButton } from '..';

import { Decorator } from '../../../Utilities/Storybook/DocsDecorator';
import { Primary, ArgsTable, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
import { examplesJson, infoDescription } from './config/DocsConfig';
import { argTypes } from './config/argTypes';

export default {
  title: 'Basics/SplitButton',
  component: SplitButton,
  argTypes: argTypes,
  args: {
    story: 'prod',
  },
  parameters: {
    ...Decorator(Primary, ArgsTable, PRIMARY_STORY, examplesJson, infoDescription, argTypes),
  },
};

export const PlaygroundLite = ({
  label,
  items = [
    { id: '001-id', label: 'Send', icon: 'send', tooltip: 'Send via email' },
    { id: '002-id', label: 'Preview', icon: false, disabled: true },
    { id: '003-id', label: 'Save', icon: false },
  ],
  ...args
}) => {
  return (
    <div className="p-m" style={{ height: '200px' }}>
      <SplitButton {...args} label={label} items={items} />
    </div>
  );
};
