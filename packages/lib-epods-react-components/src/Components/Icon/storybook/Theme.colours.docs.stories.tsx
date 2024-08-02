import React from 'react';
import { MIcon } from '..';

import { getStorybookBaseTableConfig, getStorybookFormTableConfig } from '../../../Utilities/types/SharedProps';
import { IIcon } from '../types';
import { Tooltip } from '../../Tooltip';
import { Search } from '../../../Icons/Search';

export default {
  title: 'Basics/Iconography/Theme/Colours',
  component: MIcon,
  argTypes: {
    icon: { table: { category: 'Options' } },
    size: { table: { category: 'Options' } },
    color: { table: { category: 'Options' } },
    ...getStorybookBaseTableConfig,
    ...getStorybookFormTableConfig,
  },
  parameters: {
    layout: 'centered',
    docs: {
      source: {
        // type: 'code' // It shows all code of story not only the badge definition
      },
      description: {
        component: '',
      },
    },
  },
};

export const Colours = ({ ...args }: IIcon) => {
  return (
    <>
      <MIcon {...args} icon="search" color="validated" size="large" />
      <MIcon {...args} icon="search" color="error" size="large" />
      <MIcon {...args} icon="search" color="warning" size="large" />
      <MIcon {...args} icon="search" color="information" size="large" />
      <MIcon {...args} icon="search" color="magenta" size="large" />
    </>
  );
};
