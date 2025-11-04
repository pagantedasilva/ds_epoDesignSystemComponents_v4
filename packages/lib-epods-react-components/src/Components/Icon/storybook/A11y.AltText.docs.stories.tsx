import React from 'react';
import { MIcon } from '..';

import { getStorybookBaseTableConfig } from '../../../Utilities/types/SharedProps';
import { IIcon } from '../types';
import { argTypes } from './config/argTypes';

export default {
  title: 'Basics/Iconography/Accessibility/Alternative Text',
  component: MIcon,
  argTypes: {
    ...argTypes,
    ...getStorybookBaseTableConfig,
  },
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: '',
      },
    },
  },
};

export const AlternativeText = ({ ...args }: IIcon) => {
  return <MIcon {...args} title="Global menu" icon="apps" />;
};
