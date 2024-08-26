import React from 'react';
import { MIcon } from '..';

import { getStorybookBaseTableConfig, getStorybookFormTableConfig } from '../../../Utilities/types/SharedProps';
import { IIcon } from '../types';
import { Tooltip } from '../../Tooltip';
import { Search } from '../../../Icons/Search';

export default {
  title: 'Basics/Iconography/Patterns/With Tooltip',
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

export const WithTooltip = ({ ...args }: IIcon) => {
  return (
    <Tooltip content="Hello :)" placement="bottom">
      <span>
        <MIcon tabindex={0} {...args} icon="warning"></MIcon>
      </span>
    </Tooltip>
  );
};
