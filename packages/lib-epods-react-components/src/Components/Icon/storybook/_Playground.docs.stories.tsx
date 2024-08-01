import React from 'react';

import { MIcon } from '..';
import { DocMIcon as Icon, IPropTypes } from './IconDoc';
import { getStorybookBaseTableConfig, getStorybookFormTableConfig } from '../../../Utilities/types/SharedProps';

import { Decorator } from '../../../Utilities/Storybook/DocsDecorator';
import { Primary, ArgsTable, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
import { examplesJson, infoDescription } from './config/DocsConfig';

export default {
  title: 'Basics/Iconography',
  component: Icon,
  argTypes: {
    icon: { table: { category: 'Options' } },
    size: { table: { category: 'Options' } },
    color: { table: { category: 'Options' } },
  },
  parameters: {
    ...Decorator(Primary, ArgsTable, PRIMARY_STORY, examplesJson, infoDescription, {
      icon: { table: { category: 'Options' } },
      size: { table: { category: 'Options' } },
      color: { table: { category: 'Options' } },
    }),
  },
};

export const Playground = ({ ...args }: IPropTypes) => {
  const { icon = 'search', ...rest } = args;
  return <MIcon {...rest} icon={icon} />;
};
