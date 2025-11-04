import React from 'react';
import { MIcon } from '..';

import { Tooltip } from '../../Tooltip';
import { IIcon } from '../types';

export default {
  title: 'Basics/Iconography/Patterns/With Tooltip',
  component: MIcon,
  parameters: {
    layout: 'centered',
    docs: {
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
