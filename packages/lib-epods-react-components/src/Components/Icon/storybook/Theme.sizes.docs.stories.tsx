import React from 'react';
import { MIcon } from '..';
import { IIcon } from '../types';

export default {
  title: 'Basics/Iconography/Theme/Sizes',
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

export const Sizes = ({ ...args }: IIcon) => {
  return (
    <>
      <MIcon {...args} icon="search" size="x-small" />
      <MIcon {...args} icon="search" size="small" />
      <MIcon {...args} icon="search" size="medium" />
      <MIcon {...args} icon="search" size="large" />
      <MIcon {...args} icon="search" size="x-large" />
    </>
  );
};
