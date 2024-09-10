import React from 'react';

import { ArgsTable, Primary, PRIMARY_STORY } from '@storybook/addon-docs';
import { Decorator } from '../../../Utilities/Storybook/DocsDecorator';
import { ApplicationNumber } from '../index';
import { IDummyProps } from '../types';
import { argTypes } from './config/argTypes';
import { examplesJson, infoDescription } from './config/DocsConfig';

export default {
  title: 'EPO/ApplicationNumber',
  component: ApplicationNumber,
  argTypes: argTypes,
  args: {
    story: 'prod',
  },
  parameters: {
    ...Decorator(Primary, ArgsTable, PRIMARY_STORY, examplesJson, infoDescription, argTypes),
  },
};

export const PlaygroundLite = ({ ...args }: IDummyProps) => (
  <div className="p-m">
    <ApplicationNumber {...args} />
  </div>
);
