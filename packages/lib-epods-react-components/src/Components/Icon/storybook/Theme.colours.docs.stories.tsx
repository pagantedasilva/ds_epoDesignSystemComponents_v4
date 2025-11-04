import React from 'react';
import { MIcon } from '..';

import { IIcon } from '../types';

export default {
  title: 'Basics/Iconography/Theme/Colours',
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
