import React from 'react';

import { Link, LinkProps } from '..';

import { Decorator } from '../../../Utilities/Storybook/DocsDecorator';
import { Primary, ArgsTable, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
import { examplesJson, infoDescription } from './config/DocsConfig';
import { argTypes } from './config/argTypes';

export default {
  title: 'Navigation/Link',
  component: Link,
  argTypes: argTypes,
  args: {
    story: 'prod',
  },
  parameters: {
    ...Decorator(Primary, ArgsTable, PRIMARY_STORY, examplesJson, infoDescription, argTypes),
  },
};

export const PlaygroundLite = ({ ...args }: LinkProps) => {
  return (
    <p className="p-m my-0 ">
      Go to{' '}
      <Link href={''} {...args}>
        Patent Workbench (PWB)
      </Link>
    </p>
  );
};
