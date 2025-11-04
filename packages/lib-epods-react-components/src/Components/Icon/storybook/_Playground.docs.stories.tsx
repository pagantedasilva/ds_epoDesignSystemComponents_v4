import React from 'react';

import { MIcon } from '..';
import { DocMIcon as Icon, IPropTypes } from './IconDoc';

import { ArgsTable, Primary, PRIMARY_STORY } from '@storybook/addon-docs';
import { Decorator } from '../../../Utilities/Storybook/DocsDecorator';
import { examplesJson, infoDescription } from './config/DocsConfig';
import { argTypes } from './config/argTypes';

export default {
  title: 'Basics/Iconography',
  id: 'icon--playground',
  component: Icon,
  argTypes,
  parameters: {
    layout: 'centered',
    ...Decorator(Primary, ArgsTable, PRIMARY_STORY, examplesJson, infoDescription, {
      icon: { table: { category: 'Appearance' } },
      size: { table: { category: 'Appearance' } },
      color: { table: { category: 'Appearance' } },
    }),
  },
};

export const Playground = ({ ...args }: IPropTypes) => {
  const { icon = 'search', size = 'large', ...rest } = args;
  return <MIcon icon={icon} size={size} {...rest} />;
};
