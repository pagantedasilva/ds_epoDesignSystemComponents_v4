import React from 'react';
//import { MIcon, DIcon } from '..';

import { getStorybookBaseTableConfig, getStorybookFormTableConfig } from '../../../Utilities/types/SharedProps';
import { IIcon } from '../types';
import { Tooltip } from '../../Tooltip';
import { Search } from '../../../Icons/Search';

export default {
  title: 'Basics/Iconography/Behaviour/Lazy Import',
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

export const LazyImport = ({ ...args }: IIcon) => {
  return (
    <>
      {/* <DIcon {...args} icon="search" size="x-small" path="../../../Icons/" />
			<DIcon {...args} icon="search" size="small" path="../../../Icons/" />
			<DIcon {...args} icon="search" size="medium" path="../../../Icons/" />
			<DIcon {...args} icon="search" size="large" path="../../../Icons/" />
			<DIcon {...args} icon="search" size="x-large" path="../../../Icons/" /> */}
    </>
  );
};
