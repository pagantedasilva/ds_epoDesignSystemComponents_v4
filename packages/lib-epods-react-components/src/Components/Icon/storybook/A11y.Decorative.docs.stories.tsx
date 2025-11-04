import React from 'react';
import { MIcon } from '..';

import { getStorybookBaseTableConfig } from '../../../Utilities/types/SharedProps';
import { IIcon } from '../types';
import { argTypes } from './config/argTypes';

export default {
  title: 'Basics/Iconography/Accessibility/Decorative Icons',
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

export const DecorativeIcons = ({ ...args }: IIcon) => {
  return <MIcon {...args} aria-hidden="true" icon="warning" />;
};
